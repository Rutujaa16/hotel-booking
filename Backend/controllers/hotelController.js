import Hotel from "../models/Hotel.js";

export const createHotel = async (req, res) => {
  try {
    const hotel = await Hotel.create(req.body);
    res.json(hotel);
  } catch (err) {
    res.status(500).json(err);
  }
};

export const getHotels = async (req, res) => {
  try {
    const { city, minPrice, maxPrice, search } = req.query;
    let filter = {};

    if (city) filter.city = city;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { city: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }
    if (minPrice || maxPrice) {
      filter.pricePerNight = {};
      if (minPrice) filter.pricePerNight.$gte = minPrice;
      if (maxPrice) filter.pricePerNight.$lte = maxPrice;
    }

    const hotels = await Hotel.find(filter).populate("owner");
    res.json(hotels);
  } catch (err) {
    res.status(500).json(err);
  }
};

export const getHotelById = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id).populate("owner");
    res.json(hotel);
  } catch (err) {
    res.status(500).json(err);
  }
};