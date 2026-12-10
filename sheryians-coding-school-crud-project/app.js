const express = require("express");
const path = require("path");
const app = express();
const userModel = require("./userModel");
const PORT = 8000;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));


app.get("/", (req, res) => {
    res.render("index");
})

app.post("/create", async (req, res) => {
    try {
        const { image, username, firstname, middlename, lastname, email, bio } = req.body;
        const user = await userModel.create({
            image,
            username,
            firstname,
            middlename,
            lastname,
            email,
            bio
        });
        res.status(200).json({ message: "User Created Successfully!", user });

    } catch (error) {
        res.status(500).json({ message: "Error Creating User", error });
    }
})

app.get("/users", async (req, res) => {
    try {
        const users = await userModel.find({});
        res.render("allUsers", { users });
    } catch (error) {
        res.status(500).json({ message: "Error Retrieving Users", error });
    }
})

app.get("/users/:id", async (req, res) => {
    try {
        const user = await userModel.findById(req.params.id);
        res.render("user", { user });
    } catch (error) {
        res.status(500).json({ message: "Error Retrieving User" });
    }
})

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});