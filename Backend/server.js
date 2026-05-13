import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dns from "dns";
import { clerkMiddleware } from "@clerk/express";
import Hotel from "./models/Hotel.js";
import Room from "./models/Room.js";

import userRoutes from "./routes/userRoutes.js";
import hotelRoutes from "./routes/hotelRoutes.js";
import roomRoutes from "./routes/roomRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const app = express();

// ✅ Clerk MUST be early
app.use(clerkMiddleware());

// ✅ JSON parser ONCE only
app.use(express.json());

// CORS
app.use(cors());

// MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected");

    // Check if data already exists
    const hotelCount = await Hotel.countDocuments();
    const roomCount = await Room.countDocuments();

    if (hotelCount > 0 && roomCount > 0) {
      console.log("Data already seeded");
      return;
    }

    const cities = [
      "Mumbai",
      "Delhi",
      "Bangalore",
      "Chennai",
      "Kolkata",
      "Hyderabad",
      "Pune",
      "Ahmedabad",
      "Jaipur",
    ];

    const hotelNames = [
      "Royal Palace",
      "Ocean View Resort",
      "Grand Residency",
      "Sunset Paradise",
      "Elite Stay",
      "Luxury Inn",
      "Skyline Hotel",
      "Golden Tulip",
      "The Imperial",
      "Palm Retreat",
    ];

    const images = [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    ];

    const amenitiesList = [
      ["WiFi", "Parking"],
      ["Swimming Pool", "Restaurant"],
      ["Free Breakfast", "Gym"],
      ["Beach View", "Spa"],
      ["Air Conditioning", "Room Service"],
    ];

    let insertedHotels = [];

    if (hotelCount === 0) {
      const dummyHotels = [];

      for (let i = 1; i <= 50; i++) {
        dummyHotels.push({
          owner: new mongoose.Types.ObjectId(),
          name:
            hotelNames[
              Math.floor(Math.random() * hotelNames.length)
            ] + " " + i,
          city:
            cities[
              Math.floor(Math.random() * cities.length)
            ],
          address: `Street ${i}, India`,
          description:
            "Beautiful luxury hotel with premium facilities and comfortable stay.",
          pricePerNight:
            Math.floor(Math.random() * 7000) + 2000,
          amenities:
            amenitiesList[
              Math.floor(Math.random() * amenitiesList.length)
            ],
          images: [
            images[
              Math.floor(Math.random() * images.length)
            ],
          ],
          available: true,
          rating:
            (Math.random() * 2 + 3).toFixed(1),
          reviews:
            Math.floor(Math.random() * 500),
        });
      }

      await Hotel.insertMany(dummyHotels);
      console.log("50 Dummy Hotels Inserted");
      insertedHotels = await Hotel.find({});
    } else {
      insertedHotels = await Hotel.find({});
    }

    if (roomCount === 0) {
      const roomTypes = ["single", "double", "suite", "deluxe"];
      const roomNames = ["Single Bed", "Double Bed", "Suite", "Deluxe Room"];
      const roomAmenities = [
        ["Free WiFi"],
        ["Free WiFi", "Free Breakfast"],
        ["Free WiFi", "Free Breakfast", "Room Service"],
        ["Free WiFi", "Free Breakfast", "Room Service", "Pool Access"],
      ];

      const dummyRooms = [];
      insertedHotels.forEach((hotel) => {
        const numRooms = Math.floor(Math.random() * 3) + 2; // 2-4 rooms per hotel
        for (let i = 0; i < numRooms; i++) {
          dummyRooms.push({
            hotel: hotel._id,
            name: `${roomNames[Math.floor(Math.random() * roomNames.length)]} ${i + 1}`,
            description: "Comfortable room with modern amenities.",
            pricePerNight: hotel.pricePerNight + Math.floor(Math.random() * 1000) - 500,
            roomType: roomTypes[Math.floor(Math.random() * roomTypes.length)],
            capacity: Math.floor(Math.random() * 4) + 1,
            images: hotel.images,
            amenities: roomAmenities[Math.floor(Math.random() * roomAmenities.length)],
            available: true,
            rating: hotel.rating,
          });
        }
      });

      await Room.insertMany(dummyRooms);
      console.log(`${dummyRooms.length} Dummy Rooms Inserted`);
    }
  })
  .catch((error) => console.log(error));

// Routes
app.use("/api/users", userRoutes);
app.use("/api/hotels", hotelRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/bookings", bookingRoutes);

// Test
app.get("/api/test", (req, res) => {
  res.json({ success: true, message: "Backend Connected Successfully" });
});

app.get("/", (req, res) => {
  res.send("QuickStay API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});