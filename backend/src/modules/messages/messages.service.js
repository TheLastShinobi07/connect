const { pool } = require('../../config/database');

// Send and persist a message in the database
const sendMessage = async (senderId, receiverId, message) => {
    if (String(senderId) === String(receiverId)) {
        throw new Error('CANNOT_MESSAGE_SELF');
    }

    const receiverSql = `
        SELECT id FROM users WHERE id = ? AND is_active = TRUE LIMIT 1
    `;
    const [users] = await pool.execute(receiverSql, [receiverId]);

    if (users.length === 0) {
        throw new Error('RECEIVER_NOT_FOUND');
    }

    const insertSql = `
        INSERT INTO messages (sender_id, receiver_id, message, msg_status)
        VALUES (?, ?, ?, 'PENDING')
    `;
    const [result] = await pool.execute(insertSql, [senderId, receiverId, message]);

    const selectSql = `
        SELECT id, sender_id, receiver_id, message, msg_status, created_at, updated_at
        FROM messages
        WHERE id = ?
        LIMIT 1
    `;
    const [rows] = await pool.execute(selectSql, [result.insertId]);

    return rows[0];
};

// Retrieve conversation messages between authenticated user and contactId
const getMessages = async (userId, contactId) => {
    const userSql = `
        SELECT id FROM users WHERE id = ? AND is_active = TRUE LIMIT 1
    `;
    const [users] = await pool.execute(userSql, [contactId]);

    if (users.length === 0) {
        throw new Error('RECEIVER_NOT_FOUND');
    }

    // Mark incoming pending messages from this contact as DELIVERED upon fetch
    const deliverSql = `
        UPDATE messages
        SET msg_status = 'DELIVERED'
        WHERE sender_id = ? AND receiver_id = ? AND msg_status = 'PENDING'
    `;
    await pool.execute(deliverSql, [contactId, userId]);

    const selectSql = `
        SELECT id, sender_id, receiver_id, message, msg_status, created_at, updated_at
        FROM messages
        WHERE (sender_id = ? AND receiver_id = ?)
           OR (sender_id = ? AND receiver_id = ?)
        ORDER BY created_at ASC, id ASC
    `;
    const [messages] = await pool.execute(selectSql, [
        userId,
        contactId,
        contactId,
        userId
    ]);

    return messages;
};

// Delete a message sent by the authenticated user
const deleteMessage = async (userId, messageId) => {
    const sql = `
        DELETE FROM messages WHERE id = ? AND sender_id = ?
    `;
    const [result] = await pool.execute(sql, [messageId, userId]);

    if (result.affectedRows === 0) {
        throw new Error('MESSAGE_NOT_FOUND');
    }

    return true;
};

module.exports = {
    sendMessage,
    getMessages,
    deleteMessage
};
