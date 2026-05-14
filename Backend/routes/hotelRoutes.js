import express from "express";
import Hotel from "../models/Hotel.js";
import Booking from "../models/Booking.js";

const router = express.Router();


// ✅ GET ALL HOTELS
router.get("/", async (req, res) => {
  try {
    const hotels = await Hotel.find();

    res.json(hotels);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


// ✅ CHECK AVAILABILITY
router.get("/:id/availability", async (req, res) => {
  try {
    const { checkIn, checkOut } = req.query;

    if (!checkIn || !checkOut) {
      return res.status(400).json({
        message: "checkIn and checkOut required",
      });
    }

    const overlapping = await Booking.findOne({
      hotel: req.params.id,
      status: { $ne: "cancelled" },

      $or: [
        {
          checkInDate: {
            $lte: new Date(checkOut),
          },

          checkOutDate: {
            $gte: new Date(checkIn),
          },
        },
      ],
    });

    res.json({
      available: !overlapping,
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Server error",
    });
  }
});

export default router;