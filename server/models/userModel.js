const mongoose = require('mongoose')

// schema create
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        require: true
    },
    email: {
        type: String,
        require: true,
        unique: true
    },
    password: {
        type: String,
        require: true
    },
    bio: {
        type: String,
        default: "BookStore User"
    },
    role: {
        type: String,
        default: "User"
    },
    profile: {
        type: String,
        default: ""
    }
})

// create model
const users = mongoose.model("users", userSchema)
module.exports = users