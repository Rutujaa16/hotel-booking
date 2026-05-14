import express from "express";
import Booking from "../models/Booking.js";
import { authMiddleware, attachUser } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, attachUser, async (req, res) => {
  try {
    const {
      hotel,
      room,
      checkInDate,
      checkOutDate,
      totalNights,
      totalPrice,
      guestDetails,
    } = req.body;

    if (!hotel || !room || !checkInDate || !checkOutDate) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const overlapping = await Booking.findOne({
      hotel,
      status: { $ne: "cancelled" },
      $or: [
        {
          checkInDate: { $gte: new Date(checkInDate), $lt: new Date(checkOutDate) },
        },
        {
          checkOutDate: { $gt: new Date(checkInDate), $lte: new Date(checkOutDate) },
        },
        {
          checkInDate: { $lte: new Date(checkInDate) },
          checkOutDate: { $gte: new Date(checkOutDate) },
        },
      ],
    });

    if (overlapping) {
      return res.status(409).json({
        message: "Room not available for these dates",
      });
    }

    const booking = await Booking.create({
      user: req.user._id,
      hotel,
      room,
      checkInDate,
      checkOutDate,
      totalNights,
      totalPrice,
      status: "booked",
      isPaid: false,
      guestDetails,
    });

    res.status(201).json(booking);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;