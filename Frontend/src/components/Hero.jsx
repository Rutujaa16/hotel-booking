import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { assets, cities } from "../assets/assets";
import heroImage from "../assets/heroImage.png";

const Hero = () => {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("Mumbai");
  const [checkIn, setCheckIn] = useState("2025-03-15");
  const [checkOut, setCheckOut] = useState("2025-03-15");
  const [guests, setGuests] = useState(2);

  const badgeVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: 0.2 },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay: 0.4 },
    },
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay: 0.6 },
    },
  };

  const searchBarVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, delay: 0.8 },
    },
  };

  return (
    <div
      className='hero-spotlight relative flex flex-col items-start justify-center px-6 md:px-16 lg:px-24 xl:px-32 text-white bg-no-repeat bg-cover bg-center min-h-screen overflow-hidden pt-20'
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      {/* Enhanced Overlay with gradient fade */}
      <div className='absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/30 pointer-events-none'></div>

      {/* Animated Glow Elements */}
      <motion.div
        className='absolute left-10 top-28 w-36 h-36 rounded-full bg-[#49B9FF]/20 blur-3xl'
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className='absolute right-16 bottom-24 w-44 h-44 rounded-full bg-white/15 blur-3xl'
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
      />

      {/* Badge */}
      <motion.p
        variants={badgeVariants}
        initial="hidden"
        animate="visible"
        className='bg-gradient-to-r from-[#49B9FF]/40 to-[#49B9FF]/20 px-4 py-2 rounded-full backdrop-blur-md border border-[#49B9FF]/30 ultimate-badge relative z-10 text-sm md:text-base'
      >
        ✨ The Ultimate Hotel Experience
      </motion.p>

      {/* Title */}
      <motion.h1
        variants={titleVariants}
        initial="hidden"
        animate="visible"
        className='font-playfair text-3xl md:text-5xl lg:text-6xl font-bold max-w-2xl mt-6 relative z-10 leading-tight'
      >
        Discover Your Perfect <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#49B9FF] to-[#87e4ff]'>Luxury</span> Destination
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        variants={subtitleVariants}
        initial="hidden"
        animate="visible"
        className='max-w-2xl mt-4 text-base md:text-lg text-gray-200 relative z-10 leading-relaxed'
      >
        Experience unparalleled luxury and comfort at the world's most exclusive hotels and resorts. Begin your journey to premium hospitality today.
      </motion.p>

      {/* Search Bar */}
      <motion.div
        variants={searchBarVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-5xl mt-10 mb-6 relative z-10"
      >
        <div className="bg-white/10 backdrop-blur-xl text-black rounded-2xl shadow-2xl border border-white/20 p-3 md:p-4 flex flex-col md:flex-row items-stretch gap-3">

          {/* Destination */}
          <motion.div
            whileHover={{ backgroundColor: "rgba(255,255,255,0.15)" }}
            className="flex-1 px-4 py-3 md:py-2 rounded-xl transition-colors"
          >
            <p className="text-xs text-white/70 flex items-center gap-1 mb-1">
              <img src={assets.locationIcon} className="h-4" />
              Destination
            </p>

            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full outline-none font-semibold bg-transparent text-white text-base"
            >
              {cities.map((city) => (
                <option key={city} value={city} className="bg-black">{city}</option>
              ))}
            </select>
          </motion.div>

          {/* Divider */}
          <div className="hidden md:block w-px bg-white/10" />

          {/* Check In */}
          <motion.div
            whileHover={{ backgroundColor: "rgba(255,255,255,0.15)" }}
            className="flex-1 px-4 py-3 md:py-2 rounded-xl transition-colors"
          >
            <p className="text-xs text-white/70 flex items-center gap-1 mb-1">
              <img src={assets.calenderIcon} className="h-4" />
              Check in
            </p>

            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full outline-none font-semibold bg-transparent text-white text-base"
            />
          </motion.div>

          {/* Divider */}
          <div className="hidden md:block w-px bg-white/10" />

          {/* Check Out */}
          <motion.div
            whileHover={{ backgroundColor: "rgba(255,255,255,0.15)" }}
            className="flex-1 px-4 py-3 md:py-2 rounded-xl transition-colors"
          >
            <p className="text-xs text-white/70 flex items-center gap-1 mb-1">
              <img src={assets.calenderIcon} className="h-4" />
              Check out
            </p>

            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full outline-none font-semibold bg-transparent text-white text-base"
            />
          </motion.div>

          {/* Divider */}
          <div className="hidden md:block w-px bg-white/10" />

          {/* Guests */}
          <motion.div
            whileHover={{ backgroundColor: "rgba(255,255,255,0.15)" }}
            className="w-full md:w-[100px] px-4 py-3 md:py-2 rounded-xl transition-colors"
          >
            <p className="text-xs text-white/70 mb-1">Guests</p>

            <input
              type="number"
              min={1}
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full outline-none font-semibold bg-transparent text-white text-base"
            />
          </motion.div>

          {/* Search Button */}
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(73,185,255,0.4)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() =>
              navigate("/rooms", {
                state: { city: destination, checkIn, checkOut, guests }
              })
            }
            className="bg-gradient-to-r from-[#49B9FF] to-[#1a7cfe] text-white px-6 md:px-8 py-3 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg transition-all font-semibold whitespace-nowrap"
          >
            <img src={assets.searchIcon} className="h-5" />
            <span className="hidden md:inline">Search</span>
          </motion.button>

        </div>
      </motion.div>
    </div>
  );
};

export default Hero;