const users = require('../models/userModel')
const jwt = require('jsonwebtoken')
const books = require('../models/bookModel')


exports.registerController = async (req, res) => {
    console.log("inside register api");

    // destructed the req body data 
    const { name, email, password } = req.body
    console.log(name, email, password);


    try {
        const exitingUser = await users.findOne({ email })
        if (exitingUser) {
            res.status(409).json("User Already Exist")

        }
        else {
            const newUser = new users({ username: name, email, password })
            await newUser.save()
            res.status(200).json(newUser)

        }
    }
    catch (err) {
        res.status(400).json(err)
    }


}

// login logic
//const { data, password } = req.body
// const user=await users.findone({$or:{[{username:data},{email:data}]}})
// if(user){
// if(user.password==password){
// res.status(200).json(user)
// }
// else{
// res.status(404).json("inavlid password")
// }
// }
// else{
// res.status(404).json("account doent exist")
// }


exports.loginController = async (req, res) => {
    console.log("inside loginController");

    const { email, password } = req.body
    try {
        const exitingloginUser = await users.findOne({ email })
        if (exitingloginUser) {

            if (exitingloginUser.password == password) {

                //token

                const token = jwt.sign({ UserEmail: exitingloginUser.email }, process.env.jwt_password)
                res.status(200).json({ user: exitingloginUser, token })

            }

            else {
                res.status(404).json("Invalid email or password")
            }
        }

        else {
            res.status(401).json("Account Not Exist")
        }
    }
    catch (err) {
        res.status(500).json(err)
    }
}

// google sigin
exports.googleloginController = async (req, res) => {
    // console.log("BACKEND REQ BODY ===>", req.body);
    console.log("Inside googleLoginController");

    const { username, email, password, profile } = req.body
    try {
        const exitingUser = await users.findOne({ email })
        if (exitingUser) {

            // if (!exitingUser.profile || exitingUser.profile === "") {
            //     exitingUser.profile = profile;
            //     await exitingUser.save();
            // }

            const token = jwt.sign({ userEmail: exitingUser.email }, process.env.jwt_password)
            res.status(200).json({ user: exitingUser, token })
        }
        else {
            const newUser = new users({ username, email, password, profile })
            await newUser.save()
            const token = jwt.sign({ userEmail: newUser.email }, process.env.jwt_password)
            res.status(200).json({ user: newUser, token })
        }

    }
    catch (err) {
        res.status(500).json(err)
    }




}

// get all users 
exports.getAllUsersController = async (req, res) => {
    console.log("inside  getalladmin usersController");
    try {
        const book = await users.find({ role: "User" })
        res.status(200).json(book)


    }
    catch (err) {
        res.status(500).json(err)
    }


}

exports.updateAdminController = async (req, res) => {
    console.log("inside updateAdminController");
    const { username, password, profile } = req.body
    const prof = req.file ? req.file.filename : profile
    const email = req.payload

    try {
     const updatedUser=await users.findOneAndUpdate({ email }, { username, password, profile: prof }, { new: true })
        res.status(200).json(updatedUser)

    }
    catch (err) {
        res.status(500).json(err)
    }


}

