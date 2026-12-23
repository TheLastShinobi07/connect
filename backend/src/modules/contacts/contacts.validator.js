const { body, param } = require('express-validator');

const addContactValidator = [
    body('contact_id')
    .notEmpty()
    .withMessage('Contact ID is required.')
    .isInt({ min: 1 })
    .withMessage('Contact ID must be a valid positive integer.')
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