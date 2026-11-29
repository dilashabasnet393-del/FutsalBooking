
const mongoose = require("mongoose");

const courtSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        location: {
            type: String,
            required: true
        },

        pricePerHour: {
            type: Number,
            required: true
        },

        description: {
            type: String
        },

        available: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

const Court = mongoose.model("Court", courtSchema);

module.exports = Court;
