

const mongoose = require("mongoose");
const Booking = require("../models/Booking");
const Court = require("../models/Court");

// Convert date string into a valid date
const getBookingDate = (dateString) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
        return null;
    }

    const date = new Date(`${dateString}T00:00:00.000Z`);

    if (date.toISOString().slice(0, 10) !== dateString) {
        return null;
    }

    return date;
};

// Check whether the selected date is in the past
const isPastDate = (dateString) => {
    const today = new Date();
    const todayString =
        `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

    return dateString < todayString;
};

// Validate one-hour booking slots
const isValidSlot = (startTime, endTime) => {
    const timePattern = /^([01]\d|2[0-3]):00$/;
    const endPattern = /^([01]\d|2[0-3]|24):00$/;

    if (!timePattern.test(startTime) || !endPattern.test(endTime)) {
        return false;
    }

    const startHour = Number(startTime.split(":")[0]);
    const endHour = Number(endTime.split(":")[0]);

    return endHour === startHour + 1;
};

// Generate unique slot key
const makeSlotKey = (court, date, startTime) => {
    return `${court}_${date}_${startTime}`;
};

// CREATE BOOKING
const createBooking = async (req, res) => {
    try {
        const {
            court,
            bookingDate,
            startTime,
            endTime
        } = req.body;

        if (!court || !bookingDate || !startTime || !endTime) {
            return res.status(400).json({
                message: "Please provide all booking details"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(court)) {
            return res.status(400).json({
                message: "Invalid court ID"
            });
        }

        const date = getBookingDate(bookingDate);

        if (!date || isPastDate(bookingDate)) {
            return res.status(400).json({
                message: "Please select a valid future date"
            });
        }

        if (!isValidSlot(startTime, endTime)) {
            return res.status(400).json({
                message: "Please select a valid one-hour slot"
            });
        }

        const existingCourt = await Court.findById(court);

        if (!existingCourt || !existingCourt.available) {
            return res.status(404).json({
                message: "Court is not available"
            });
        }

        const slotKey = makeSlotKey(court, bookingDate, startTime);

        const existingBooking = await Booking.findOne({ slotKey });

        if (existingBooking) {
            return res.status(409).json({
                message: "This time slot is already booked"
            });
        }

        const booking = await Booking.create({
            user: req.user.userId,
            court,
            bookingDate: date,
            startTime,
            endTime,
            totalPrice: existingCourt.pricePerHour,
            status: "pending",
            slotKey
        });

        return res.status(201).json({
            message: "Booking created successfully",
            booking
        });

    } catch (error) {
        console.error("Create booking error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                message: "This time slot is already booked"
            });
        }

        return res.status(500).json({
            message: "Server error while creating booking"
        });
    }
};

// GET ALL BOOKINGS (ADMIN)
const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("user", "name email")
            .populate("court")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            count: bookings.length,
            bookings
        });

    } catch (error) {
        console.error("Get all bookings error:", error);
        return res.status(500).json({
            message: "Server error"
        });
    }
};

// GET LOGGED-IN USER BOOKINGS
const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({
            user: req.user.userId
        })
            .populate("court")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            count: bookings.length,
            bookings
        });

    } catch (error) {
        console.error("Get my bookings error:", error);
        return res.status(500).json({
            message: "Server error"
        });
    }
};

// GET SINGLE BOOKING
const getBookingById = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid booking ID"
            });
        }

        const booking = await Booking.findById(req.params.id)
            .populate("user", "name email")
            .populate("court");

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        const ownerId = booking.user?._id?.toString();
        const isOwner = ownerId === req.user.userId.toString();
        const isAdmin = req.user.role === "admin";

        if (!isOwner && !isAdmin) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        return res.status(200).json({ booking });

    } catch (error) {
        console.error("Get booking error:", error);
        return res.status(500).json({
            message: "Server error"
        });
    }
};

// UPDATE BOOKING
const updateBooking = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid booking ID"
            });
        }

        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        const isOwner =
            booking.user.toString() === req.user.userId.toString();

        const isAdmin = req.user.role === "admin";

        if (!isOwner && !isAdmin) {
            return res.status(403).json({
                message: "You cannot update this booking"
            });
        }

        if (booking.status === "cancelled") {
            return res.status(400).json({
                message: "Cancelled bookings cannot be updated"
            });
        }

        const { bookingDate, startTime, endTime } = req.body;

        if (!bookingDate || !startTime || !endTime) {
            return res.status(400).json({
                message: "Please provide date and time"
            });
        }

        const date = getBookingDate(bookingDate);

        if (!date || isPastDate(bookingDate) ||
            !isValidSlot(startTime, endTime)) {
            return res.status(400).json({
                message: "Invalid booking date or time"
            });
        }

        const slotKey = makeSlotKey(
            booking.court,
            bookingDate,
            startTime
        );

        const existingBooking = await Booking.findOne({
            slotKey,
            _id: { $ne: booking._id }
        });

        if (existingBooking) {
            return res.status(409).json({
                message: "This time slot is already booked"
            });
        }

        booking.bookingDate = date;
        booking.startTime = startTime;
        booking.endTime = endTime;
        booking.slotKey = slotKey;

        await booking.save();

        return res.status(200).json({
            message: "Booking updated successfully",
            booking
        });

    } catch (error) {
        console.error("Update booking error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                message: "This time slot is already booked"
            });
        }

        return res.status(500).json({
            message: "Server error"
        });
    }
};

// CANCEL BOOKING
const cancelBooking = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid booking ID"
            });
        }

        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        const isOwner =
            booking.user.toString() === req.user.userId.toString();

        const isAdmin = req.user.role === "admin";

        if (!isOwner && !isAdmin) {
            return res.status(403).json({
                message: "You are not allowed to cancel this booking"
            });
        }

        if (booking.status === "cancelled") {
            return res.status(400).json({
                message: "This booking is already cancelled"
            });
        }

        booking.status = "cancelled";
        booking.slotKey = undefined;

        await booking.save();

        return res.status(200).json({
            message: "Booking cancelled successfully",
            booking
        });

    } catch (error) {
        console.error("Cancel booking error:", error);

        return res.status(500).json({
            message: "Server error while cancelling booking"
        });
    }
};

// EXPORT ALL CONTROLLERS
module.exports = {
    createBooking,
    getAllBookings,
    getMyBookings,
    getBookingById,
    updateBooking,
    cancelBooking
};
