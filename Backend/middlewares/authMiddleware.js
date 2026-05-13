import { clerkMiddleware, getAuth } from "@clerk/express";
import User from "../models/User.js";

// Clerk authentication middleware
export const authMiddleware = clerkMiddleware();

// Attach DB user after Clerk auth
export const attachUser = async (req, res, next) => {
  try {
    const { userId } = getAuth(req);

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const user = await User.findOne({ clerkId: userId });

    if (!user) {
      return res.status(401).json({ message: "User not found in DB" });
    }

    req.user = user;
    next();
  } catch (error) {
    console.log("Auth Error:", error);
    res.status(500).json({ message: "Auth middleware error" });
  }
};