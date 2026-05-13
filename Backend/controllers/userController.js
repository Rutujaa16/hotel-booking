import User from "../models/User.js";


// =============================
// GET USER DATA
// =============================
export const getUserData = async (req, res) => {
  try {
    // req.user is set from authMiddleware
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated",
      });
    }

    res.status(200).json({
      success: true,
      role: req.user.role || "user",
      recentSearchedCities: req.user.recentSearchedCities || [],
    });

  } catch (error) {
    console.log("getUserData error:", error);

    res.status(500).json({
      success: false,
      message: "Error fetching user data",
    });
  }
};


// =============================
// STORE RECENT SEARCHED CITY
// =============================
export const storeRecentSearchedCity = async (req, res) => {
  try {
    const { city } = req.body;

    const user = req.user;

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated",
      });
    }

    if (!city) {
      return res.status(400).json({
        success: false,
        message: "City is required",
      });
    }

    // ensure array exists
    if (!user.recentSearchedCities) {
      user.recentSearchedCities = [];
    }

    // remove if already exists
    user.recentSearchedCities =
      user.recentSearchedCities.filter((item) => item !== city);

    // add to front
    user.recentSearchedCities.unshift(city);

    // keep only latest 5
    if (user.recentSearchedCities.length > 5) {
      user.recentSearchedCities =
        user.recentSearchedCities.slice(0, 5);
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: "City stored successfully",
      recentSearchedCities: user.recentSearchedCities,
    });

  } catch (error) {
    console.log("storeRecentSearchedCity error:", error);

    res.status(500).json({
      success: false,
      message: "Error storing recent searched city",
    });
  }
};