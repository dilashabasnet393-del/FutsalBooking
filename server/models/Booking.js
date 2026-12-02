
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        court: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Court",
            required: true
        },

        bookingDate: {
            type: Date,
            required: true
        },

        startTime: {
            type: String,
            required: true,
            match: /^([01]\d|2[0-3]):00$/
        },

        endTime: {
            type: String,
            required: true,
            match: /^([01]\d|2[0-3]|24):00$/
        },

        totalPrice: {
            type: Number,
            required: true,
            min: 0
        },

        status: {
            type: String,
            enum: ["pending", "confirmed", "cancelled"],
            default: "pending"
        },

        slotKey: {
            type: String,
            unique: true,
            sparse: true
        }
    },
    { timestamps: true }
);

const Booking = mongoose.model("Booking", bookingSchema);

module.exports = Booking;
