const express = require("express");
const router = express.Router();

const Booking = require("../models/Booking");
const Room = require("../models/Room");
const Customer = require("../models/Customer");

// CREATE BOOKING
router.post("/", async (req, res) => {
    try {
        const {
            roomId,
            customerId,
            checkinDate,
            checkOutDate,
            numberOfGuests
        } = req.body;

        const room = await Room.findById(roomId);
        const customer = await Customer.findById(customerId);

        if (!room || !customer) {
            return res.status(404).json({
                message: "Room or Customer not found"
            });
        }

        if (room.status !== "Available") {
            return res.status(400).json({
                message: "Room is not available"
            });
        }

        const checkin = new Date(checkinDate);
        const checkout = new Date(checkOutDate);

        if (isNaN(checkin) || isNaN(checkout) || checkout <= checkin) {
            return res.status(400).json({
                message: "Invalid booking dates"
            });
        }

        if (numberOfGuests < 1 || numberOfGuests > room.capacity) {
            return res.status(400).json({
                message: "Invalid number of guests"
            });
        }

        const nights = Math.ceil(
            (checkout - checkin) / (1000 * 60 * 60 * 24)
        );

        const totalAmount = nights * room.pricePerNight;

        const booking = new Booking({
            roomId,
            customerId,
            checkinDate,
            checkOutDate,
            numberOfGuests,
            totalAmount
        });

        await booking.save();

        res.status(201).json(booking);

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// GET ALL BOOKINGS
router.get("/", async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("roomId")
            .populate("customerId");

        res.json(bookings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET BOOKINGS BY CUSTOMER ID
router.get("/customer/:customerId", async (req, res) => {
    try {
        const bookings = await Booking.find({
            customerId: req.params.customerId
        }).populate("roomId").populate("customerId");

        res.json(bookings);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// CANCEL BOOKING
router.patch("/:id/cancel", async (req, res) => {
    try {
        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { bookingStatus: "Cancelled" },
            { new: true }
        );

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        res.json({
            message: "Booking cancelled successfully",
            booking
        });

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// GET BOOKING BY ID
router.get("/:id", async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate("roomId")
            .populate("customerId");

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        res.json(booking);

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;