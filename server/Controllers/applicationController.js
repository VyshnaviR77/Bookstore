const appliactions = require('../models/appModel');

exports.addApplicationController = async (req, res) => {
    console.log("inside Add application Controller");

    const { fullname, jobTitle, location, qualification, email, phone, coverLetter } = req.body
    const resume = req.file.filename

    try {
        const exitingAppliaction = await appliactions.findOne({ fullname, jobTitle, location })
        if (exitingAppliaction) {
            res.status(404).json("Already exits")
        }
        else {
            const newApp = new appliactions({ fullname, jobTitle, location, qualification, email, phone, coverLetter, resume })
            await newApp.save()
            res.status(200).json(newApp)
        }

    }
    catch (err) {
        res.status(500).json(err)

    }

}


exports.getApplicationController = async (req, res) => {
    console.log("inside get  application Controller");

    
    try {
        const appliaction = await appliactions.find()
       
        
        res.status(200).json(appliaction)
        

    }
    catch (err) {
        res.status(500).json(err)

    }

}
