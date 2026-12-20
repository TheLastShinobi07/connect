const { body } = require('express-validator');

const signupValidator = [

    // Username Validation
    body('username')
    .trim()
    .notEmpty()
    .withMessage('Username is required.')
    .bail()
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characyers.')
    .bail()
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username can only contain letters, numbers and underscore.'),

    // Email validation
    body('email')
    .trim()
    .notEmpty()
    .withMessage("Email is required.")
    .bail()
    .isEmail()
    .withMessage('Please provide a valid email address.')
    .bail()
    .normalizeEmail(),

    // Phone Validation
    body('phone')
    .notEmpty()
    .withMessage('Phone number is required.')
    .bail()
    .isMobilePhone('any')
    .withMessage('Plealse provide a valid phone number'),

    // Password Validation
    body('password')
    .notEmpty()
    .withMessage('Password is required.')
    .bail()
    .isLength({ min: 12, max: 128})
    .withMessage('Password must be between 12 and 128 characters.')
];


const loginValidator = [
    body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required.')
    .bail()
    .isEmail()
    .withMessage('Enter a valid email')
    .normalizeEmail(),

    body('password')
    .isString()
    .withMessage('Password most be a string.')
    .bail()
    .notEmpty()
    .withMessage('Password is required.')
    .bail()
    .isLength({ max: 128 })
    .withMessage('Password is too long')
];

module.exports = { 
    signupValidator,
    loginValidator
 };