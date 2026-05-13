import express from "express";
import {
  createHotel,
  getHotels,
  getHotelById,
} from "../controllers/hotelController.js";

const router = express.Router();

router.post("/", createHotel);
router.get("/", getHotels);
router.get("/:id", getHotelById);

export default router;