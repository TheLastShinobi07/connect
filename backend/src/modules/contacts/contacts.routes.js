const express = require('express');
const router = express.Router();

const contactsController = require('./contacts.controller');

const {
    addContactValidator,
    removeContactValidator
} = require('./contacts.validator');

const validateRequest = require('../../middlewares/validate.middleware');
const authenticateUser = require('../../middlewares/auth.middleware');

// Add a contact
router.post(
    '/add',
    authenticateUser,
    addContactValidator,
    validateRequest,
    contactsController.addContact
);

// Get all contacts
router.get(
    '/',
    authenticateUser,
    contactsController.getContacts
);

// Remove a contact
router.delete(
    '/:contactId',
    authenticateUser,
    removeContactValidator,
    validateRequest,
    contactsController.removeContact
);

module.exports = router;