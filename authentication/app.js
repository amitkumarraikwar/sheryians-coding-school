const express = require("express");
const path = require("path");
const cookie = require("cookie-parser");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userModel = require("./models/user.model");

const app = express();
const JWT_SECRET = "secret";
const PORT = 8080;

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(cookie());


app.get("/", (req, res) => {
    res.render("index");
})

app.get("/home", (req, res) => {
    res.render("home");
})


app.post("/signup", async (req, res) => {
    try {
        const { username, fullName, age, email, password } = req.body;

        // Validate fields
        if (!username || !fullName || !age || !email || !password) {
            return res.status(400).json({
                message: "Please fill all the fields"
            });
        }

        // Generate salt and hash password
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);

        // Create user in MongoDB
        const user = await userModel.create({
            username,
            fullName,
            age,
            email,
            password: hash
        });

        // Send response
        return res.status(201).redirect("/home");

    } catch (error) {
        console.error("Signup Error:", error);

        return res.status(500).json({
            message: "Something went wrong"
        });
    }
});

app.get("/login", (req, res) => {
    res.render("login");
})

app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Please fill all the fields"
            });
        }

        // Find user in MongoDB
        const userLogin = await userModel.findOne({ email });

        if (!userLogin) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            userLogin.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        // Generate JWT
        const token = jwt.sign(
            {
                userId: userLogin._id,
                email: userLogin.email
            },
            JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        // Store JWT in cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.redirect("/home");

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            message: "Something went wrong"
        });
    }
});

app.post("/logout", (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax"
    });

    return res.redirect("/login");
})

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
})