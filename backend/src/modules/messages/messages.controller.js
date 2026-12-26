const messagesService = require('./messages.service');

// Send a message
const sendMessage = async (req, res) => {
    try {
        const senderId = req.user.id;
        const { receiver_id, message } = req.body;

        const savedMessage = await messagesService.sendMessage(
            senderId,
            receiver_id,
            message
        );

        return res.status(201).json({
            success: true,
            message: 'Message sent successfully.',
            data: savedMessage
        });
    } catch (error) {
        if (error.message === 'CANNOT_MESSAGE_SELF') {
            return res.status(400).json({
                success: false,
                message: 'You cannot send a message to yourself.'
            });
        }

        if (error.message === 'RECEIVER_NOT_FOUND') {
            return res.status(404).json({
                success: false,
                message: 'Recipient not found.'
            });
        }

        console.error('Send message error:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        });
    }
};

// Get conversation messages with a contact
const getMessages = async (req, res) => {
    try {
        const userId = req.user.id;
        const contactId = req.params.contactId;

        const messages = await messagesService.getMessages(userId, contactId);

        return res.status(200).json({
            success: true,
            message: 'Messages retrieved successfully.',
            data: messages
        });
    } catch (error) {
        if (error.message === 'RECEIVER_NOT_FOUND') {
            return res.status(404).json({
                success: false,
                message: 'Contact not found.'
            });
        }

        console.error('Get messages error:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        });
    }
};

// Delete a message
const deleteMessage = async (req, res) => {
    try {
        const userId = req.user.id;
        const messageId = req.params.messageId;

        await messagesService.deleteMessage(userId, messageId);

        return res.status(200).json({
            success: true,
            message: 'Message deleted successfully.'
        });
    } catch (error) {
        if (error.message === 'MESSAGE_NOT_FOUND') {
            return res.status(404).json({
                success: false,
                message: 'Message not found.'
            });
        }

        console.error('Delete message error:', error);

        return res.status(500).json({
            success: false,
            message: 'Internal server error.'
        });
    }
};

module.exports = {
    sendMessage,
    getMessages,
    deleteMessage
};
