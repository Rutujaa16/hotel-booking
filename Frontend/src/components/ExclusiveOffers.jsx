import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import exclusiveOfferCardImg1 from "../assets/exclusiveOfferCardImg1.png";
import exclusiveOfferCardImg2 from "../assets/exclusiveOfferCardImg2.png";
import exclusiveOfferCardImg3 from "../assets/exclusiveOfferCardImg3.png";

const offers = [
  {
    id: 1,
    title: "Summer Package",
    description: "Enjoy a complimentary night and daily breakfast",
    expiry: "Expires Aug 31",
    discount: "25%",
    badge: "LIMITED",
    image: exclusiveOfferCardImg1,
  },
  {
    id: 2,
    title: "Romantic Getaway",
    description: "Special couples package including spa treatment",
    expiry: "Expires Sep 20",
    discount: "20%",
    badge: "COUPLES",
    image: exclusiveOfferCardImg2,
  },
  {
    id: 3,
    title: "Early Bird Special",
    description: "Book 60 days in advance and save on your stay",
    expiry: "Expires Aug 31",
    discount: "20%",
    badge: "ADVANCE",
    image: exclusiveOfferCardImg3,
  },
];

const ExclusiveOffers = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className="relative py-24 px-6 md:px-16 lg:px-24 bg-black overflow-hidden">

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#49B9FF]/5 via-black to-black pointer-events-none" />

      <div className="relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-8"
        >

          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-white mb-4">
              Exclusive <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#49B9FF] to-[#87e4ff]">Offers</span>
            </h2>

            <p className="text-gray-300 mt-4 max-w-2xl text-lg leading-relaxed">
              Take advantage of our limited-time offers and special packages to enhance your stay and create unforgettable memories.
            </p>
          </div>

          <Link to="/offers">
            <motion.button
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
              className="text-lg font-semibold text-[#49B9FF] hover:text-[#87e4ff] transition-colors whitespace-nowrap"
            >
              View All Offers →
            </motion.button>
          </Link>
        </motion.div>

        {/* Offer Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16"
        >

          {offers.map((offer, index) => (
            <Link to="/offers" key={offer.id}>
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -12 }}
                className="relative h-[280px] rounded-2xl overflow-hidden group cursor-pointer"
              >

                {/* Image */}
                <motion.img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.12 }}
                  transition={{ duration: 0.5 }}
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-black/90 transition-all duration-300" />

                {/* Shine Effect */}
                <motion.div
                  className="absolute top-0 left-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: 'linear-gradient(135deg, rgba(73,185,255,0.15) 0%, transparent 50%)',
                  }}
                />

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">

                  {/* Top */}
                  <div className="flex items-center justify-between">
                    <motion.p
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 }}
                      className="bg-gradient-to-r from-[#49B9FF] to-[#1a7cfe] text-white inline-block px-3 py-1.5 rounded-full text-xs font-bold shadow-lg"
                    >
                      {offer.badge}
                    </motion.p>

                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                      className="text-3xl font-bold text-[#49B9FF]"
                    >
                      {offer.discount}
                      <span className="text-lg text-white/70 ml-1">OFF</span>
                    </motion.p>
                  </div>

                  {/* Bottom */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                  >
                    <h3 className="text-2xl lg:text-3xl font-playfair font-bold mb-2">
                      {offer.title}
                    </h3>

                    <p className="text-gray-100 text-sm lg:text-base mb-3 line-clamp-2">
                      {offer.description}
                    </p>

                    <div className="flex items-center justify-between pt-3 border-t border-white/20">
                      <p className="text-xs text-gray-300">
                        {offer.expiry}
                      </p>

                      <motion.button
                        whileHover={{ x: 3 }}
                        className="text-sm font-semibold text-[#49B9FF] hover:text-[#87e4ff] transition-colors"
                      >
                        Explore →
                      </motion.button>
                    </div>
                  </motion.div>

                </div>
              </motion.div>
            </Link>
          ))}

        </motion.div>
      </div>
    </div>
  );
};

export default ExclusiveOffers;