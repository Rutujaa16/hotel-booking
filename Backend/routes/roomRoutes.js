import express from "express";
import {
  getRooms,
  createRoom,
  getRoomsByHotel,
  getRoomById,
} from "../controllers/roomController.js";

const router = express.Router();

router.get("/", getRooms);
router.post("/", createRoom);
router.get("/:id", getRoomById);
router.get("/hotel/:hotelId", getRoomsByHotel);

export default router;