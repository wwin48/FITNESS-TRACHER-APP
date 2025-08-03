const express = require('express');
const { authLogin, authRegister } = require('../controller/auth')
const router = express.Router();

router.post('/login', authLogin)
router.post('/register', authRegister)

module.exports = router;