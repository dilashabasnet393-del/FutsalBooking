
const Booking = require("../models/Booking");
const Court = require("../models/Court");

// Create a new booking
const createBooking = async (req, res) => {
    try {
        const {
            court,
            bookingDate,
            startTime,
            endTime,
            totalPrice
        } = req.body;

        // Check required fields
        if (
            !court ||
            !bookingDate ||
            !startTime ||
            !endTime ||
            totalPrice === undefined
        ) {
            return res.status(400).json({
                message: "Please provide all booking details"
            });
        }
        // Validate booking date
const selectedDate = new Date(bookingDate);

if (isNaN(selectedDate.getTime())) {
    return res.status(400).json({
        message: "Invalid booking date"
    });
}

// Check that booking date is not in the past
const today = new Date();
today.setHours(0, 0, 0, 0);
selectedDate.setHours(0, 0, 0, 0);

if (selectedDate < today) {
    return res.status(400).json({
        message: "Booking date cannot be in the past"
    });
}

// Validate time format
const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;

if (!timeRegex.test(startTime) || !timeRegex.test(endTime)) {
    return res.status(400).json({
        message: "Please provide valid time in HH:MM format"
    });
}

// Check end time
if (endTime <= startTime) {
    return res.status(400).json({
        message: "End time must be later than start time"
    });
}
        // Check whether court exists
        const existingCourt = await Court.findById(court);

        if (!existingCourt) {
            return res.status(404).json({
                message: "Court not found"
            });
        }

        // Create booking
        const booking = await Booking.create({
            user: req.user.userId,
            court,
            bookingDate,
            startTime,
            endTime,
            totalPrice
        });

        res.status(201).json({
            message: "Booking created successfully!",
            booking
        });

    } catch (error) {
        console.error("Create booking error:", error);

        res.status(500).json({
            message: "Server error while creating booking"
        });
    }
};


// Get all bookings (Admin)
const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("user", "name email")
            .populate("court", "name location pricePerHour");

        res.status(200).json({
            count: bookings.length,
            bookings
        });

    } catch (error) {
        console.error("Get bookings error:", error);

        res.status(500).json({
            message: "Server error while fetching bookings"
        });
    }
};


// Get bookings of the logged-in user
const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({
            user: req.user.userId
        })
            .populate("court", "name location pricePerHour");

        res.status(200).json({
            count: bookings.length,
            bookings
        });

    } catch (error) {
        console.error("Get my bookings error:", error);

        res.status(500).json({
            message: "Server error while fetching your bookings"
        });
    }
};


// Get a single booking by ID
const getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate("user", "name email")
            .populate("court", "name location pricePerHour");

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        // Check booking ownership
        if (
            req.user.role !== "admin" &&
            booking.user._id.toString() !== req.user.userId
        ) {
            return res.status(403).json({
                message: "Access denied. You can only view your own bookings."
            });
        }

        res.status(200).json({
            booking
        });

    } catch (error) {
        console.error("Get booking by ID error:", error);

        res.status(500).json({
            message: "Server error while fetching booking"
        });
    }
};


// Update an existing booking
const updateBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        // Check whether booking exists
        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        // Check booking ownership
        if (
            req.user.role !== "admin" &&
            booking.user.toString() !== req.user.userId
        ) {
            return res.status(403).json({
                message: "Access denied. You can only update your own bookings."
            });
        }

        // Update allowed booking fields
        const { bookingDate, startTime, endTime } = req.body;

        if (bookingDate !== undefined) {
            booking.bookingDate = bookingDate;
        }

        if (startTime !== undefined) {
            booking.startTime = startTime;
        }

        if (endTime !== undefined) {
            booking.endTime = endTime;
        }

        await booking.save();

        res.status(200).json({
            message: "Booking updated successfully!",
            booking
        });

    } catch (error) {
        console.error("Update booking error:", error);

        res.status(500).json({
            message: "Server error while updating booking"
        });
    }
};

// Cancel an existing booking
const cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        // Check whether booking exists
        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        // Check booking ownership
        if (
            req.user.role !== "admin" &&
            booking.user.toString() !== req.user.userId
        ) {
            return res.status(403).json({
                message: "Access denied. You can only cancel your own bookings."
            });
        }

        // Check whether already cancelled
        if (booking.status === "cancelled") {
            return res.status(400).json({
                message: "Booking is already cancelled"
            });
        }

        // Update booking status
        booking.status = "cancelled";

        await booking.save();

        res.status(200).json({
            message: "Booking cancelled successfully!",
            booking
        });

    } catch (error) {
        console.error("Cancel booking error:", error);

        res.status(500).json({
            message: "Server error while cancelling booking"
        });
    }
};
// Export all controller functions
module.exports = {
    createBooking,
    getAllBookings,
    getMyBookings,
    getBookingById,
    updateBooking,
    cancelBooking
};
