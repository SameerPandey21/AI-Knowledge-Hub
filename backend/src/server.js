
require("dotenv").config();

const app = require("./app");
const { connectDB, pool } = require("./config/db");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        // Connect to PostgreSQL before starting Express
        await connectDB();

        // Start Express server only after successful DB connection
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Failed to start server:", error.message);
        await pool.end();
        process.exit(1);
    }
};

startServer();
