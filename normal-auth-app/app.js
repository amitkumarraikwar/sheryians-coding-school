
const express = require("express");
const path = require("path");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");

const userModel = require("./models/user.model");
const postModel = require("./models/post.model");

const app = express();
const PORT = 2026;

// Middleware
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(cookieParser());


// JWT Authentication Middleware
async function isLoggedIn(req, res, next) {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.redirect("/login");
        }

        const decoded = jwt.verify(token, "JWT_SECRET");

        const user = await userModel.findById(decoded.userid);

        if (!user) {
            return res.redirect("/login");
        }

        req.user = user;
        next();

    } catch (error) {
        res.clearCookie("token");
        return res.redirect("/login");
    }
}

app.get("/error", (req, res) => {
    res.render("error")
})

app.get("/", isLoggedIn, async (req, res) => {
    try {
        const posts = await postModel
            .find()
            .populate("user")
            .sort({ createdAt: -1 });

        res.render("index", {
            user: req.user,
            posts
        });

    } catch (error) {
        console.log(error);
        res.status(500).render("error");
    }
});

// Profile Route
app.get("/profile", isLoggedIn, (req, res) => {
    res.render("profile", { user: req.user });
});

// Register Routes
app.get("/register", (req, res) => {
    res.render("register");
});

app.post("/register", async (req, res) => {
    try {
        const { username, name, email, password, age } = req.body;

        if (!username || !name || !email || !password || !age) {
            return res.status(400).send("Please fill all the fields");
        }

        const existingUser = await userModel.findOne({
            $or: [{ email }, { username }]
        });

        if (existingUser) {
            return res.status(409).send("User already registered!");
        }

        // Hash Password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create User
        const user = await userModel.create({
            username,
            name,
            email,
            password: hashedPassword,
            age: Number(age)
        });

        // Generate JWT
        const token = jwt.sign(
            {
                username: user.username,
                email: user.email,
                userid: user._id
            },
            "JWT_SECRET",
            { expiresIn: "1d" }
        );

        // Set Cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: "production",
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000
        });

        res.redirect("/");

    } catch (error) {
        console.log(error);
        res.status(500).render("error");
    }
});

// Login Routes
app.get("/login", (req, res) => {
    res.render("login");
});

app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).send("Please enter email and password");
        }

        // Find User
        const userLogin = await userModel.findOne({ email });

        if (!userLogin) {
            return res.status(400).send("Invalid email or password!");
        }

        // Compare Password
        const isMatch = await bcrypt.compare(
            password,
            userLogin.password
        );

        if (!isMatch) {
            return res.status(400).send("Invalid email or password!");
        }

        // Generate JWT
        const token = jwt.sign(
            {
                username: userLogin.username,
                email: userLogin.email,
                userid: userLogin._id
            },
            "JWT_SECRET",
            { expiresIn: "1d" }
        );

        // Set Cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: "production",
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000
        });

        res.redirect("/");

    } catch (error) {
        console.log(error);
        res.status(500).render("error");
    }
});

// Logout Route
app.post("/logout", (req, res) => {
    res.clearCookie("token");
    res.redirect("/login");
});

app.post("/post", isLoggedIn, async (req, res) => {
    try {
        const { content } = req.body;

        if (!content || !content.trim()) {
            return res.status(400).send("Post cannot be empty!");
        }

        let post = await postModel.create({
            user: req.user._id,
            content: content.trim()
        })

        req.user.post.push(post._id);
        await req.user.save();
        res.redirect("/");
    } catch (error) {
        return res.status(500).render("error");
    }
});

app.post("/like/:id", isLoggedIn, async (req, res) => {
    try {
        const post = await postModel.findById(req.params.id);

        if(!post) {
            return res.status(404).send("page not found");
        }

        const isLiked = post.likes.some(
            like => like.toString() === req.user._id.toString()
        );

        if (isLiked) {
            await postModel.findByIdAndUpdate(req.params.id,
                { $pull: { likes: req.user._id } }
            )
        } else {
            await postModel.findByIdAndUpdate(req.params.id, {
                $addToSet: { likes: req.user._id }
            })
        }

        res.redirect("/")
    } catch (error) {
        return res.status(404).render("error");
    }
})

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
