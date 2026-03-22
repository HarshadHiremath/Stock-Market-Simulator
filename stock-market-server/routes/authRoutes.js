const express = require('express');
const router = express.Router();
const { signUp, signIn } = require('../controllers/authController');

// @route   POST /api/auth/signup
// @desc    Register user and create trading account
router.post('/signup', signUp);

// @route   POST /api/auth/signin
// @desc    Authenticate user and get token
router.post('/signin', signIn);

module.exports = router;