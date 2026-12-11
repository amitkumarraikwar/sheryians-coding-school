const mongoose = require("mongoose");


mongoose.connect(`mongodb://localhost:27017/authentication`).then(() => console.log("Connected to MongoDB")).catch((err) => console.log(err));

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        minLength: 3,
        maxLength: 18,
        trim: true,
        lowercase: true
    },
    fullName: {
        type: String,
        required: true,
        trim: true
    },
    age: {
        type: Number,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        trim: true,
        minLength: 8
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("User", userSchema);