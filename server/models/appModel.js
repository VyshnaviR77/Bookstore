const mongoose = require('mongoose')


const appliactionSchema = new mongoose.Schema({
    fullname: {
        type: String,
        required: true
    },
    jobTitle: {
        type: String,
        required: true
    },
    location:{
        type: String,
        required: true 
    },
    qualification: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: Number,
        required: true
    },
    coverLetter: {
        type: String,
        required: true
    },
    resume: {
        type: String,
        required: true
    }

})
const appliactions = mongoose.model("application", appliactionSchema)
module.exports = appliactions