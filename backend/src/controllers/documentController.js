
const { pool } = require("../config/db");
const fs = require("fs/promises");

// Upload a document
const uploadDocument = async (req, res) => {
    try {
        // Check whether a file was uploaded
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a PDF file"
            });
        }

        // Get organization and user IDs from verified JWT
        const organizationId = req.user.organizationId;
        const userId = req.user.userId;

        // Save document information in PostgreSQL
        const result = await pool.query(
            `INSERT INTO documents
            (organization_id, uploaded_by, filename, file_path,
             mime_type, file_size, status)
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING id, organization_id, uploaded_by, filename,
                      mime_type, file_size, status, created_at`,
            [
                organizationId,
                userId,
                req.file.originalname,
                req.file.path,
                req.file.mimetype,
                req.file.size,
                "uploaded"
            ]
        );

        return res.status(201).json({
            success: true,
            message: "Document uploaded successfully",
            document: result.rows[0]
        });

    } catch (error) {
        // Remove uploaded file if database operation fails
        if (req.file) {
            try {
                await fs.unlink(req.file.path);
            } catch (cleanupError) {
                console.error("File cleanup error:", cleanupError.message);
            }
        }

        console.error("Document upload error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to upload document"
        });
    }
};

const getDocuments = async (req, res) => {
    try {
        const organizationId = req.user.organizationId;

        const result = await pool.query(
            `SELECT
                id,
                filename,
                mime_type,
                file_size,
                status,
                created_at
             FROM documents
             WHERE organization_id = $1
             ORDER BY created_at DESC`,
            [organizationId]
        );

        return res.status(200).json({
            success: true,
            count: result.rows.length,
            documents: result.rows
        });

    } catch (error) {
        console.error("Get documents error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to retrieve documents"
        });
    }
};

const deleteDocument = async (req, res) => {
    try {
        const documentId = req.params.id;
        const organizationId = req.user.organizationId;

        // Find document belonging to the user's organization
        const result = await pool.query(
            `SELECT id, file_path
             FROM documents
             WHERE id = $1 AND organization_id = $2`,
            [documentId, organizationId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Document not found"
            });
        }

        const document = result.rows[0];

        // Delete the physical PDF file
        try {
            await fs.unlink(document.file_path);
        } catch (error) {
            if (error.code !== "ENOENT") {
                throw error;
            }
        }

        // Delete document metadata from PostgreSQL
        await pool.query(
            `DELETE FROM documents
             WHERE id = $1 AND organization_id = $2`,
            [documentId, organizationId]
        );

        return res.status(200).json({
            success: true,
            message: "Document deleted successfully"
        });

    } catch (error) {
        console.error("Delete document error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to delete document"
        });
    }
};



module.exports = { uploadDocument, getDocuments, deleteDocument };
