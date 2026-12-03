
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const {
    createBooking,
    getAllBookings,
    getMyBookings,
    getCourtAvailability,
    getBookingById,
    updateBooking,
    cancelBooking
} = require("../controllers/bookingController");

// Create booking (logged-in users)
router.post("/", protect, createBooking);

// Get all bookings (admin only)
router.get("/", protect, adminOnly, getAllBookings);

// Get logged-in user's bookings
router.get("/my-bookings", protect, getMyBookings);

// Check court availability for a selected date
router.get("/availability", getCourtAvailability);

// Get one booking by ID
// Keep this route AFTER specific GET routes
router.get("/:id", protect, getBookingById);

// Update booking
router.put("/:id", protect, updateBooking);

// Cancel booking
router.patch("/:id/cancel", protect, cancelBooking);

module.exports = router;
