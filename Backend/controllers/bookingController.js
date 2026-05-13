import User from "../models/User.js";
import Room from "../models/Room.js";
import Booking from "../models/Booking.js";
import Hotel from "../models/Hotel.js";

// ✅ Check Room Availability Function
const checkRoomAvailability = async (
  roomId,
  checkInDate,
  checkOutDate
) => {
  const bookings = await Booking.find({
    room: roomId,
    status: "booked",
    $or: [
      {
        checkInDate: { $lt: checkOutDate },
        checkOutDate: { $gt: checkInDate },
      },
    ],
  });

  return bookings.length === 0;
};



// ✅ API: Check Availability
// POST /api/bookings/check-availability
export const checkAvailabilityAPI = async (req, res) => {
  try {
    const { roomId, checkInDate, checkOutDate } = req.body;

    if (!roomId || !checkInDate || !checkOutDate) {
      return res.status(400).json({
        success: false,
        message: "Please provide all fields",
      });
    }

    const isAvailable = await checkRoomAvailability(
      roomId,
      new Date(checkInDate),
      new Date(checkOutDate)
    );

    res.status(200).json({
      success: true,
      available: isAvailable,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};



// ✅ API: Create Booking
// POST /api/bookings/book
export const createBooking = async (req, res) => {
  try {
    const {
      user,
      hotel,
      room,
      checkInDate,
      checkOutDate,
      guestDetails,
      paymentDetails,
    } = req.body;

    // Check room exists
    const roomData = await Room.findById(room);

    if (!roomData) {
      return res.status(404).json({
        success: false,
        message: "Room not found",
      });
    }

    // Check availability
    const isAvailable = await checkRoomAvailability(
      room,
      new Date(checkInDate),
      new Date(checkOutDate)
    );

    if (!isAvailable) {
      return res.status(400).json({
        success: false,
        message: "Room is not available",
      });
    }

    // Calculate total nights
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);

    const totalNights = Math.ceil(
      (checkOut - checkIn) / (1000 * 60 * 60 * 24)
    );

    // Calculate total price
    const totalPrice =
      totalNights * roomData.pricePerNight;

    // Create booking
    const booking = await Booking.create({
      user,
      hotel,
      room,
      checkInDate,
      checkOutDate,
      totalPrice,

      guestDetails,

      paymentDetails,

      isPaid:
        paymentDetails?.paymentStatus === "paid",
    });

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};



// ✅ API: Get User Bookings
// GET /api/bookings/user/:userId
export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.params.userId,
    })
      .populate("hotel")
      .populate("room");

    res.status(200).json({
      success: true,
      totalBookings: bookings.length,
      bookings,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};



// ✅ API: Total Revenue
// GET /api/bookings/total-revenue
export const getTotalRevenue = async (req, res) => {
  try {
    const bookings = await Booking.find({
      isPaid: true,
    });

    const totalRevenue = bookings.reduce(
      (sum, booking) => sum + booking.totalPrice,
      0
    );

    res.status(200).json({
      success: true,
      totalRevenue,
      totalBookings: bookings.length,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};