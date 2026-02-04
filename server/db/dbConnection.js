const mongoose = require('mongoose')


const CONNECTION_STRING = process.env.connection_string

mongoose.connect(CONNECTION_STRING).then(res => {
    console.log("MongoDB atlas connected to BDserver");

}).catch(err => {
    console.log("connection failed");
    console.log(err);


})