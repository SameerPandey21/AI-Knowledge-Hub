
const { Pool } = require("pg");

// Create a PostgreSQL connection pool
const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
});

// Check whether PostgreSQL is reachable
const connectDB = async () => {
    try {
        await pool.query("SELECT 1");
        console.log("PostgreSQL connected successfully!");
    } catch (error) {
        console.error("PostgreSQL connection failed:", error.message);
        throw error;
    }
};

module.exports = { pool, connectDB };
