const { body, param } = require('express-validator');

const sendMessageValidator = [
    body('receiver_id')
        .notEmpty()
        .withMessage('Receiver ID is required.')
        .bail()
        .isInt({ min: 1 })
        .withMessage('Receiver ID must be a valid positive integer.'),

    body('message')
        .isString()
        .withMessage('Message must be a string.')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('Message cannot be empty.')
        .bail()
        .isLength({ max: 5000 })
        .withMessage('Message cannot exceed 5000 characters.')
];

const getMessagesValidator = [
    param('contactId')
        .notEmpty()
        .withMessage('Contact ID is required.')
        .bail()
        .isInt({ min: 1 })
        .withMessage('Contact ID must be a valid positive integer.')
];

const deleteMessageValidator = [
    param('messageId')
        .notEmpty()
        .withMessage('Message ID is required.')
        .bail()
        .isInt({ min: 1 })
        .withMessage('Message ID must be a valid positive integer.')
];

module.exports = {
    sendMessageValidator,
    getMessagesValidator,
    deleteMessageValidator
};
