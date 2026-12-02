
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const {
    createBooking,
    getAllBookings,
    getMyBookings,
    getBookingById,
    updateBooking,
    cancelBooking
} = require("../controllers/bookingController");
console.log("protect:", typeof protect);
console.log("createBooking:", typeof createBooking);

// Create booking (logged-in users)
router.post("/", protect, createBooking);
console.log("protect:", typeof protect);
console.log("createBooking:", typeof createBooking);

// Get all bookings (admin only)
router.get("/", protect, adminOnly, getAllBookings);
router.get("/my-bookings", protect, getMyBookings);
router.get("/:id", protect, getBookingById);
router.put("/:id", protect, updateBooking);
router.patch("/:id/cancel", protect, cancelBooking);
module.exports = router;