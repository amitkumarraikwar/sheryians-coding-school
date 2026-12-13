const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/authapptrail")
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.log(err));


const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        minLength: 3
    },
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        unique: true,
        required: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        trim: true,
        minLength: 8
    },
    age: {
        type: Number,
        required: true,
        trim: true
    },
    post: [
        { type: mongoose.Schema.Types.ObjectId, ref: "post" }
    ]
}, { timestamps: true });


module.exports = mongoose.model("user", userSchema);