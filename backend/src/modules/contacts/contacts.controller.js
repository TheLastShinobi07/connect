
const contactsService = require('./contacts.service');

// Add contact
const addContact = async (req, res) => {
    try {
        const userId = req.user.id;
        const { contact_id } = req.body;

        const contact = await contactsService.addContact(
            userId,
            contact_id
        );

        return res.status(201).json({
            success: true,
            message: 'Contact added successfully.',
            data: contact
        });

    } catch (error) {
        if (error.message === 'CANNOT_ADD_SELF') {
            return res.status(400).json({
                success: false,
                message: 'You cannot add yourself as a contact.'
            });
        }

        if (error.message === 'CONTACT_NOT_FOUND') {
            return res.status(404).json({
                success: false,
                message: 'Contact not found.'
            });
        }

        if (error.message === 'CONTACT_ALREADY_EXISTS') {
            return res.status(409).json({
                success: false,
                message: 'Contact already exists.'
            });
        }

        console.error('Add contact error:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        });
    }
};


// Get contacts
const getContacts = async (req, res) => {
    try {
        const userId = req.user.id;

        const contacts = await contactsService.getContacts(userId);

        return res.status(200).json({
            success: true,
            message: 'Contacts retrieved successfully.',
            data: contacts
        });

    } catch (error) {
        console.error('Get contacts error:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        });
    }
};


// Remove contact
const removeContact = async (req, res) => {
    try {
        const userId = req.user.id;
        const contactId = req.params.contactId;

        await contactsService.removeContact(userId, contactId);

        return res.status(200).json({
            success: true,
            message: 'Contact removed successfully.'
        });

    } catch (error) {
        if (error.message === 'CONTACT_NOT_FOUND') {
            return res.status(404).json({
                success: false,
                message: 'Contact not found.'
            });
        }

        console.error('Remove contact error:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        });
    }
};


module.exports = {
    addContact,
    getContacts,
    removeContact
};
