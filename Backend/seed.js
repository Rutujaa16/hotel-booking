import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";

import Hotel from "./models/Hotel.js";
import { hotels } from "./data/dummyData.js";

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    await Hotel.deleteMany();

    await Hotel.insertMany(hotels);

    console.log("Dummy Data Inserted");

    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

seedData();