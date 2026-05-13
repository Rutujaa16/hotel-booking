import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";

const HotelCard = ({ room, index }) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    setRotateX((y - centerY) / 10);
    setRotateY((centerX - x) / 10);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <Link
      to={`/rooms/${room._id}`}
      onClick={() => scrollTo(0, 0)}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        viewport={{ once: true, margin: "-100px" }}
        whileHover={{ y: -12 }}
        style={{
          transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transformStyle: "preserve-3d",
        }}
        className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/20 shadow-2xl hover:shadow-[0_30px_60px_rgba(73,185,255,0.2)] transition-all duration-500 group h-full"
      >
        {/* Hotel Image */}
        <div className="relative overflow-hidden h-56 md:h-64">
          <motion.img
            src={room.images[0]}
            alt={room.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5 }}
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Best Seller Badge */}
          {index === 0 && (
            <motion.p
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute top-3 left-3 px-3 py-1.5 bg-gradient-to-r from-[#49B9FF] to-[#1a7cfe] backdrop-blur-md rounded-full text-xs font-semibold text-white shadow-lg"
            >
              ⭐ Best Seller
            </motion.p>
          )}
        </div>

        {/* Content */}
        <div className="p-5 md:p-6 flex flex-col gap-4">

          {/* Hotel Name + Rating */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-playfair text-lg md:text-xl font-semibold text-white leading-tight flex-1">
              {room.hotel.name}
            </h3>

            <motion.div
              whileHover={{ scale: 1.1 }}
              className="flex items-center gap-1 text-sm font-bold text-[#49B9FF] bg-white/10 px-2 py-1 rounded-lg whitespace-nowrap"
            >
              <img
                src={assets.starIconFilled}
                alt="star"
                className="w-4 h-4"
              />
              4.5
            </motion.div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-2">
            <img
              src={assets.locationIcon}
              alt="location"
              className="w-4 h-4 flex-shrink-0"
            />

            <span className="text-white/70 text-sm line-clamp-1">
              {room.hotel.address}
            </span>
          </div>

          {/* Price + Button */}
          <div className="flex items-end justify-between pt-2 border-t border-white/10">
            <div>
              <p className="text-white/70 text-sm mb-1">Starting from</p>
              <p className="text-white font-bold">
                <span className="text-2xl">
                  ${room.pricePerNight}
                </span>
                <span className="text-sm text-white/50 ml-1">
                  /night
                </span>
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-[#49B9FF] to-[#1a7cfe] hover:shadow-lg text-white px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-300 shadow-md"
            >
              Book Now
            </motion.button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default HotelCard;