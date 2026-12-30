
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const organizationRoutes = require("./routes/organizationRoutes");
const documentRoutes = require("./routes/documentRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/organizations", organizationRoutes);
app.use("/api/documents", documentRoutes);
// Health check
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "AI Knowledge Hub API is running"
    });
});

module.exports = app;
