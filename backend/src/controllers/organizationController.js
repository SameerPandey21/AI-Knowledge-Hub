
const { pool } = require("../config/db");

// Get the authenticated user's organization
const getCurrentOrganization = async (req, res) => {
    try {
        const organizationId = req.user.organizationId;

        const result = await pool.query(
            `SELECT id, name, created_at
             FROM organizations
             WHERE id = $1`,
            [organizationId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Organization not found"
            });
        }

        return res.status(200).json({
            success: true,
            organization: result.rows[0]
        });

    } catch (error) {
        console.error("Get organization error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = { getCurrentOrganization };
