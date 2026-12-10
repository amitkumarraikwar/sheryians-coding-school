const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/crudproject")
    .then(() => console.log("connection successful"))
    .catch((err) => console.log(err));

const userSchema = new mongoose.Schema({
    image: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true,
        unique: true,
        minlength: 3,
        maxlength: 30,
        lowercase: true,
        trim: true
    },
    firstname: {
        type: String,
        required: true,
        trim: true
    },
    middlename: {
        type: String,
        default: "",
        trim: true
    },
    lastname: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    bio: {
        type: String,
        required: true,
        minlength: 12,
        maxlength: 512,
        trim: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("User", userSchema);
