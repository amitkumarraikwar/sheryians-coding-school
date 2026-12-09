const express = require('express');
const app = express();
const PORT = 4000;
const userModel = require('./userModel');

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.get("/", (req, res) => {
    res.send("Hello World");
})


app.get("/create", async (req, res) => {
    try {
        const userCreated = await userModel.create({
            fullName: {
                firstName: "Prince",
                middleName: "Kumar",
                lastName: "Singh"
            },
            age: 22,
            email: "prince@gmail.com"
        });

        res.status(201).json({
            message: "User created successfully",
            user: userCreated
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


app.get("/read", async (req, res) => {
    try {
        const allUsers = await userModel.find();
        res.status(200).json({ message: "All users fetched successfully", users: allUsers })
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
})


app.get("/read/:email", async (req, res) => {
    try {
        const getOneUser = await userModel.findOne({ email: req.params.email });
        res.status(200).json({  message: "User fetched successfully", user: getOneUser});
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
})


app.get("/update", async (req, res) => {
    try {
        const updateUser = await userModel.findOneAndUpdate({ email: "amit@gmail.com" }, { "fullName.firstName": "Anshika", "fullName.middleName": "", "fullName.lastName": "Sharma" }, { new: true });
        res.send(updateUser);
        res.status(200).json({ message: "User updated successfully", user: updateUser });
    } catch (error) {
        res.status(500).json({  message: error.message });
    }
})


app.get("/delete/:email", async (req, res) => {
    try {
        const deleteUser = await userModel.findOneAndDelete({ email: req.params.email });
        res.status(200).json({ message: "User deleted successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})


app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
})