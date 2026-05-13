import express from "express";
import {
  createBooking,
  getUserBookings,
  checkAvailabilityAPI,
  getTotalRevenue,
} from "../controllers/bookingController.js";

const router = express.Router();

router.post("/check-availability", checkAvailabilityAPI);
router.post("/", createBooking);
router.get("/user/:userId", getUserBookings);
router.get("/revenue/total", getTotalRevenue);

export default router;