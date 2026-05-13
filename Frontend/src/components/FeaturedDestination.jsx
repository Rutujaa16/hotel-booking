import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";
import { getHotels } from "../services/api";
import { Link } from "react-router-dom";

const FeaturedDestination = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        setLoading(true);
        const response = await getHotels();
        setHotels(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  if (loading) {
    return (
      <div className="py-24 px-6 md:px-16 lg:px-24 bg-black text-center">
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-white text-lg"
        >
          ✨ Loading Premium Hotels...
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative py-24 px-6 md:px-16 lg:px-24 bg-black overflow-hidden">

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#49B9FF]/10 via-black to-black pointer-events-none" />

      <div className="relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-white mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#49B9FF] to-[#87e4ff]">Destinations</span>
          </h2>

          <p className="text-gray-300 mt-4 max-w-3xl mx-auto text-lg">
            Explore our curated selection of luxury hotels and exclusive resorts across India
          </p>
        </motion.div>

        {/* Horizontal Scroll */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-5 snap-x snap-mandatory"
        >
          {hotels.map((hotel, index) => (
            <motion.div
              key={hotel._id}
              variants={itemVariants}
              className="min-w-[320px] md:min-w-[360px] snap-center"
            >
              <Link to={`/rooms/${hotel._id}`}>
                <motion.div
                  whileHover={{ y: -12 }}
                  className="h-full bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/20 shadow-2xl hover:shadow-[0_30px_60px_rgba(73,185,255,0.2)] transition-all duration-500 group cursor-pointer"
                >
                  {/* Image Container */}
                  <div className="relative overflow-hidden h-56">
                    <motion.img
                      src={hotel.images?.[0]}
                      alt={hotel.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Badge */}
                    <motion.p
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 }}
                      className="absolute top-4 left-4 bg-gradient-to-r from-[#49B9FF] to-[#1a7cfe] px-4 py-2 rounded-full text-sm font-semibold text-white shadow-lg"
                    >
                      {index % 2 === 0 ? "⭐ Best Seller" : "✨ New"}
                    </motion.p>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col gap-4">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-playfair text-xl font-semibold text-white leading-tight flex-1">
                        {hotel.name}
                      </h3>

                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="flex items-center gap-1 text-sm font-bold text-[#49B9FF] bg-white/10 px-2.5 py-1.5 rounded-lg whitespace-nowrap"
                      >
                        <img
                          src={assets.starIconFilled}
                          alt="star"
                          className="w-4 h-4"
                        />
                        {hotel.rating || "4.5"}
                      </motion.div>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-2">
                      <img
                        src={assets.locationIcon}
                        alt="location"
                        className="w-4 h-4 flex-shrink-0"
                      />
                      <p className="text-gray-300 text-sm line-clamp-1">
                        {hotel.city}
                      </p>
                    </div>

                    {/* Divider */}
                    <div className="w-full h-px bg-white/10" />

                    {/* Footer */}
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-gray-400 text-xs mb-1">From</p>
                        <p className="text-white font-bold">
                          <span className="text-2xl">₹{hotel.pricePerNight}</span>
                          <span className="text-sm text-gray-400 ml-1">/night</span>
                        </p>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-gradient-to-r from-[#49B9FF] to-[#1a7cfe] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:shadow-lg transition-all shadow-md"
                        onClick={(e) => {
                          e.preventDefault();
                        }}
                      >
                        Book
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex justify-center mt-16"
        >
          <Link to="/rooms">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 50px rgba(73,185,255,0.2)" }}
              whileTap={{ scale: 0.95 }}
              className="border border-white/30 hover:border-[#49B9FF] bg-white/5 hover:bg-white/10 backdrop-blur-md px-8 py-3 rounded-xl text-white font-semibold transition-all duration-300"
            >
              View All Hotels →
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default FeaturedDestination;