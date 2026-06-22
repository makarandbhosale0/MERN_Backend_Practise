const express = require('express')
const authController = require("../controllers/auth.controller");


const router = express.Router();


//user register api /api/auth/register
router.post("/register", authController.registerUser)

module.exports = router;