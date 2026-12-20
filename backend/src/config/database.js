const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
const path = require('path');

// Load environment Variables
dotenv.config({
    path: path.resolve(__dirname, '../../.env')
});

// Connecting the MySQL
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,

    enableKeepAlive: true,
    keepAliveInitialDelay: 0
});

// Testing DB Connection
const connectDb = async()=>{
    try{
        const connection = await pool.getConnection();

        console.log("Connected Successfully.......");
        connection.release();
    }catch(error){
        console.error("Failed: ", error.message);
        throw error;
    }
};

module.exports = {
    pool,
    connectDb
};