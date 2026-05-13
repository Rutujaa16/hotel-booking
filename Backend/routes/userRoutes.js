import express from "express";
import {
  getUserData,
  storeRecentSearchedCity,
} from "../controllers/userController.js";

import { authMiddleware, attachUser } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Clerk auth + DB user
router.get("/", authMiddleware, attachUser, getUserData);

router.post(
  "/recent-search",
  authMiddleware,
  attachUser,
  storeRecentSearchedCity
);

export default router;