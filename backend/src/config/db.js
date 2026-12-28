const { Pool } = require("pg");

// Create a connection pool
const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
});

// Check database connection
pool.connect()
    .then((client) => {
        console.log("PostgreSQL connected successfully!");

        client.release();
    })
    .catch((error) => {
        console.error("PostgreSQL connection failed:", error.message);
    });

module.exports = pool;