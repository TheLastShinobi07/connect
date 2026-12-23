const { body, param } = require('express-validator');

const addContactValidator = [
    body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required.')
    .bail()
    .isMobilePhone('any')
    .withMessage('Please provide a valid phone number.')
];


const removeContactValidator = [
    param('contactId')
    .notEmpty()
    .withMessage('Contact ID is required.')
    .isInt({ min: 1 })
    .withMessage('Contact ID must be a valid positive integer.')
];


module.exports = {
    addContactValidator,
    removeContactValidator
}