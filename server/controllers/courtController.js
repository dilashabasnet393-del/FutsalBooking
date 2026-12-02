
const Court = require("../models/Court");



const createCourt = async (req, res) => {
    try {
        const {
            name,
            location,
            pricePerHour,
            description
        } = req.body;

        if (!name || !location || pricePerHour === undefined) {
            return res.status(400).json({
                message: "Please provide name, location and price"
            });
        }

        const court = await Court.create({
            name,
            location,
            pricePerHour,
            description
        });

        res.status(201).json({
            message: "Court created successfully!",
            court
        });

    } catch (error) {
        console.error("Create court error:", error.message);

        res.status(500).json({
            message: "Server error while creating court"
        });
    }
};


const getAllCourts = async (req, res) => {
    try {
        const courts = await Court.find();

        res.status(200).json({
            count: courts.length,
            courts
        });

    } catch (error) {
        console.error("Get courts error:", error.message);

        res.status(500).json({
            message: "Server error while fetching courts"
        });
    }
};




const getCourtById = async (req, res) => {
    try {
        const court = await Court.findById(req.params.id);

        if (!court) {
            return res.status(404).json({
                message: "Court not found"
            });
        }

        res.status(200).json(court);

    } catch (error) {
        res.status(500).json({
            message: "Invalid court ID or server error"
        });
    }
};




const updateCourt = async (req, res) => {
    try {
        const court = await Court.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!court) {
            return res.status(404).json({
                message: "Court not found"
            });
        }

        res.status(200).json({
            message: "Court updated successfully!",
            court
        });

    } catch (error) {
        res.status(400).json({
            message: "Could not update court"
        });
    }
};




const deleteCourt = async (req, res) => {
    try {
        const { id } = req.params;

        console.log("Deleting court ID:", id);

        const court = await Court.findByIdAndDelete(id);

        if (!court) {
            return res.status(404).json({
                message: "Court not found"
            });
        }

        res.status(200).json({
            message: "Court deleted successfully!",
            court
        });

    } catch (error) {
        console.error("Delete court error:", error);

        res.status(400).json({
            message: "Could not delete court",
            error: error.message
        });
    }
};




module.exports = {
    createCourt,
    getAllCourts,
    getCourtById,
    updateCourt,
    deleteCourt
};
