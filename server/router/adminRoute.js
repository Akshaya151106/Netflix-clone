const express = require('express')
const router = express.Router()
const authController = require('../controller/authController')
const adminController = require('../controller/adminController')
const authenticateMiddleware = require('../middleware/authenticateMiddleware');
const {verifyAdmin} = authenticateMiddleware;
const {adminLogin,adminRegister,adminChangePass} = authController;
const {getAllUsers,addGenre,viewGenre,addMovie,viewMovies,editMovie} = adminController;



router.post('/register',adminRegister);
router.post('/login',adminLogin); //middleware passed
router.get('/allUsers',verifyAdmin,getAllUsers);
router.post('/addMovie',verifyAdmin,addMovie)
router.post('/genre',verifyAdmin,addGenre)
router.get('/viewGenre',verifyAdmin,viewGenre)
router.put('/changePass/:id',verifyAdmin,adminChangePass);
router.get('/viewMovies',verifyAdmin,viewMovies)
router.patch('/editMovie/:id',verifyAdmin,editMovie)

module.exports = router;