
const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
    uploadDocument,
    getDocuments,
    deleteDocument
} = require("../controllers/documentController");

// Upload a PDF document
router.post(
    "/upload",
    authenticateToken,
    upload.single("file"),
    uploadDocument
);
// Get all documents belonging to the current organization
router.get(
    "/",
    authenticateToken,
    getDocuments
);
// Delete a document
router.delete(
    "/:id",
    authenticateToken,
    deleteDocument
);

module.exports = router;
