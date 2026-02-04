const express = require('express')
const userController = require('../Controllers/userController')
const bookController = require('../Controllers/bookController')
const jobController = require('../Controllers/jobController')
const appController = require('../Controllers/applicationController')
const router = express.Router()

const jwtMiddleware = require('../middleware/jwtMiddleware')

const multerConfig=require('../middleware/imageMulterMiddleware')
const pdfmulterConfig = require('../middleware/pdfMulterMiddleware')




// register
router.post('/register', userController.registerController)
router.post('/login', userController.loginController)
router.post('/google-login', userController.googleloginController)
router.get('/home-books', bookController.getHomeBookController)

router.get('/all-books',jwtMiddleware, bookController.getAllBooksController)

//-----------------------------middleware----------------------------------------
router.post('/add-book', jwtMiddleware, multerConfig.array('uploadImages', 3), bookController.addBookController)
router.get('/view-books/:id', jwtMiddleware, bookController.getIdBookController)


// ------------------user appliaction job-----------------------------------------------------
router.post('/apply-job', jwtMiddleware, pdfmulterConfig.single('resume'), appController.addApplicationController)

router.get('/all-applicants', jwtMiddleware, appController.getApplicationController)


// --------------------------------------Admin----------------------------------------------
router.get('/admin-all-books',jwtMiddleware, bookController.getAllAdminBookController)

router.put('/approved-admin-books/:id', jwtMiddleware, bookController.approvedBookController)

router.get('/admin-users-books', jwtMiddleware, userController.getAllUsersController)

// admin settings

router.put('/updateAdmin', jwtMiddleware,multerConfig.single('profile') ,userController.updateAdminController)

// ------------------------job--------------------------------
router.post('/get-jobs',jwtMiddleware, jobController.addjobController)
router.get('/jobsDetails', jwtMiddleware,jobController.getjobDetailsController)
router.delete('/deleteJob/:id', jwtMiddleware, jobController.deletejobDetailsController)


//-------------------------------user book bought and added books by user------------------------------------------------

router.get('/getUser-books', jwtMiddleware, bookController.getAllUserBookController)
router.get('/user-bought-books', jwtMiddleware, bookController.getAllUserBoughtBookController)

// delete userbook

router.delete('/Userdelete-book/:id', jwtMiddleware, bookController.deleteUserBoughtBookController)
// make payment
router.put('/make-payment', jwtMiddleware, bookController.makePaymentController)


module.exports = router