
const express = require("express");
const router = express.Router();

const {
    getCurrentOrganization
} = require("../controllers/organizationController");

const authenticateToken = require("../middleware/authMiddleware");

// Get current user's organization
router.get("/current", authenticateToken, getCurrentOrganization);

module.exports = router;
