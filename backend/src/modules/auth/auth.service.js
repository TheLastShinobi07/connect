const { pool } = require('../../config/database');
const argon2 = require('argon2');
const jwt = require('jsonwebtoken');


const registerUser = async (userData) => {
    const { username, email, phone, password } = userData;

    // Hashing the password
    const passwordHash = await argon2.hash(password, {
        type: argon2.argon2id
    });

    // Insert users data into db
    const sql = `
            INSERT INTO users(username, email, phone, password_hash, created_at, updated_at) VALUES(?, ?, ?, ?, NOW(), NOW())
    `;

    const [result] = await pool.execute(sql, [
        username,
        email,
        phone,
        passwordHash
    ]);

    // Returning the registered user info
    return{
        id: result.insertId,
        username,
        email,
        phone
    };
};



const loginUser = async ( userData ) => {
    const { email, password } = userData;

    const sql = `
        SELECT id, username, email, phone, password_hash FROM users WHERE email = ?
        LIMIT 1
    `;

    const [rows] = await pool.execute(sql, [email]);

    if(rows.length === 0){
        throw new Error('INVALID_CREDENTIALS');
    }

    const user = rows[0];

    const isPasswordValid = await argon2.verify(
        user.password_hash,
        password
    );

    if(!isPasswordValid){
        throw new Error('INVALID_CREDENTIALS');
    }


    const token = jwt.sign(
        {
            userId: user.id
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || '1h'
        }
    );

    return{
        user: {
            id: user.id,
            username: user.username,
            email: user.email,
            phone: user.phone
        },
        token
    };
};

module.exports = { 
    registerUser,
    loginUser
};