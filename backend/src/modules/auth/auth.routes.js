const express = require('express');
const router = express.Router();
const authController = require('./auth.controller');

const { signupValidator, loginValidator } = require('./auth.validator');
const validateRequest = require('../../middlewares/validate.middleware');

router.post(
    '/signup',
    signupValidator,
    validateRequest,
    authController.signup
);


router.post(
    '/login',
    loginValidator,
    validateRequest,
    authController.login
)

module.exports = router;

// const authController = require('./auth.controller');

// router.post('/register', authController.register);

// module.exports = router;