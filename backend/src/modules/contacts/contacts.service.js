const { pool } = require('../../config/database');

// Add a contact
const addContact = async (useImperativeHandle, contactId) => {
    // Prevent users from adding themselves
    if(String(userId)=== String(contactId)){
        throw new Error('CANNOT_ADD_SELF');
    }

    // Check whether the contact exists and is active
    const checkSql = `
    SELECT id FROM users WHERE id = ? AND is_active = TRUE LIMIT 1
    `;

    const [users] = await pool.execute(checkSql, [contactId]);

    if(users.length === 0){
        throw new Error('CONTACT_NOT_FOUND');
    }

    // Insert contact relationship
    const inserSql = `
        INSERT INTO user_contact(user_id, contact_id) VALUES(?, ?)
    `;

    try{
        const [result] = await pool.execute(insertSql, [
            userId,
            contactId
        ]);

        return{
            id: result.insertId,
            user_id: userId,
            contact_id: contactId
        };
    }catch(error){
        if(error.code === 'EP_DUP_ENTRY'){
            throw new Error('CONTACT_ALREADY_EXISTS');
        }

        throw error;
    }
};


// Get all contacts of the authenticated user
const getContacts = async (userId)=>{
    const sql = `
        SELECT u.id,
        u.username,
        u.email,
        u.phone,
        u.profile_pic,
        u.last_seen
        FROM user_contact AS c INNER JOIN users AS u ON c.contact_id = u.id WHERE c.user_id = ? AND u.is_active = TRUE ORDER BY c.created_at DESC
    `;

    const [contacts] = await pool.execute(sql, [userId]);
    
    return contacts;
};


// Remove a contact
const removeContact = async (userId, contactId)=>{
    const sql = `
        DELETE FROM user_contact WHERE user_id = ? AND contact_id = ?
    `;
    const [result] = await pool.execute(sql, [
        userId,
        contactId
    ]);

    if(result.affectedRow == 0){
        throw new Error('CONTACT_NOT_FOUND');
    }
    return true;
};

module.exports = {
    addContact,
    getContacts,
    removeContact
};