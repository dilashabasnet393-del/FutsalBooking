
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const {
    createCourt,
    getAllCourts,
    getCourtById,
    updateCourt,
    deleteCourt
} = require("../controllers/courtController");

// Create a new court (Admin only)
router.post("/", protect, adminOnly, createCourt);

// Get all courts (Public)
router.get("/", getAllCourts);

// Get one court by ID (Public)
router.get("/:id", getCourtById);

// Update a court (Admin only)
router.put("/:id", protect, adminOnly, updateCourt);

// Delete a court (Admin only)
router.delete("/:id", protect, adminOnly, deleteCourt);

module.exports = router;
