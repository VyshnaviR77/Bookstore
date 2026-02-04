const jobs = require('../models/jobModel');

exports.addjobController = async (req, res) => {
    console.log("inside addjobController");

    const { title, location, jobType, salary, qualification, experience, description } = req.body
    console.log(req.body);



    try {
        const exitingJob = await jobs.findOne({ title, location })
        console.log(exitingJob);
        if (exitingJob) {
            res.status(404).json("job Already exists")

        }
        else {
            const newjob = new jobs({
                title, location, jobType, salary, qualification, experience, description

            })
            console.log(newjob);

            await newjob.save()
            res.status(200).json(newjob)
        }

    }
    catch (err) {
        res.status(500).json(err)
    }

}

exports.getjobDetailsController = async (req, res) => {
    console.log("inside getjobDetailsController");
    const serachKey = req.query.search




    try {
        const jobList = await jobs.find
            ({ title: { $regex: serachKey, $options: "i" } })

        res.status(200).json(jobList)


    }
    catch (err) {
        res.status(500).json(err)
    }

}


// delete
exports.deletejobDetailsController = async (req, res) => {
    console.log("inside DeleteJobController");


    const { id } = req.params

    try {
        const deleteJob = await jobs.findByIdAndDelete({ _id: id })
        if (deleteJob) {
            res.status(200).json(deleteJob)


        }
        else {
            res.status(404).json("Job Not Found")
        }



    }
    catch (err) {
        res.status(500).json(err)
    }

}










