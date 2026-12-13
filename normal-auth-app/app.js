
const express = require("express");
const path = require("path");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");

const userModel = require("./models/user.model");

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


// Profile Route
app.get("/", isLoggedIn, (req, res) => {
    res.render("index", { user: req.user });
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
        res.status(500).send("Something went wrong!");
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
        res.status(500).send("Something went wrong!");
    }
});


// Logout Route
app.post("/logout", (req, res) => {
    res.clearCookie("token");
    res.redirect("/login");
});


// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
