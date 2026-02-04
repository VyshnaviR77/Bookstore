require('dotenv').config()
const express = require('express')
const cors = require('cors')

const router = require('./Routes/router')

require('./db/dbConnection')

// server creation
const BSserver = express()

// cors enable
BSserver.use(cors())

// use default middleare
BSserver.use(express.json())

// use route
BSserver.use(router)

// serve static files
BSserver.use("/uploads",express.static('./uploads'))
BSserver.use("/pdfuploads", express.static('./pdfuploads'))

// set up port
const PORT = process.env.PORT || 3000
BSserver.listen(PORT, () => {
    console.log(`BSserver running at port ${PORT}`);

})

BSserver.get('/', (req, res) => {
    res.status(200).send(`<h1>server running at port 3000 and waiting for client request!!!</h1>`)
})