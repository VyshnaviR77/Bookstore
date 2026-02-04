const multer = require('multer')

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        console.log(file);
        
        cb(null, ('./pdfuploads'))
    },
    filename: (req, file, cb) => {
        cb(null, (`resume-${file.originalname}`))
    }

})
// to check file type
const fileFilter = (req, file, cb) => {
    // png,jpg,jpeg
    if (file.mimetype == 'application/pdf') {
        cb(null, true)

    }
    else {
        cb(new console.error("Accept only pdf file"), false)

    }
}

const pdfmulterConfig = multer({ storage, fileFilter })
module.exports = pdfmulterConfig