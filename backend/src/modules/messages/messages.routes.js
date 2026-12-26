const express = require('express');
const router = express.Router();

const messagesController = require('./messages.controller');
const {
    sendMessageValidator,
    getMessagesValidator,
    deleteMessageValidator
} = require('./messages.validator');

const validateRequest = require('../../middlewares/validate.middleware');
const authenticateUser = require('../../middlewares/auth.middleware');

// Send a message (stored in DB; realtime Socket.IO delivery to be added later)
router.post(
    '/send',
    authenticateUser,
    sendMessageValidator,
    validateRequest,
    messagesController.sendMessage
);

// Get conversation history with a contact
router.get(
    '/:contactId',
    authenticateUser,
    getMessagesValidator,
    validateRequest,
    messagesController.getMessages
);

// Delete a sent message
router.delete(
    '/:messageId',
    authenticateUser,
    deleteMessageValidator,
    validateRequest,
    messagesController.deleteMessage
);

module.exports = router;
