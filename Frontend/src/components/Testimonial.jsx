import React, { useState } from "react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Mumbai, India",
    image: assets.userIcon,
    review:
      "I’ve used many booking platforms before, but none compare to the personalized experience and attention to detail that QuickStay provides.",
    rating: 5,
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    location: "Delhi, India",
    image: assets.userIcon,
    review:
      "The rooms were absolutely luxurious and the booking experience was seamless. QuickStay made our honeymoon truly unforgettable.",
    rating: 5,
  },
  {
    id: 3,
    name: "Anjali Patel",
    location: "Ahmedabad, India",
    image: assets.userIcon,
    review:
      "From customer support to hotel quality, everything exceeded my expectations. I’ll definitely use QuickStay again for future trips.",
    rating: 5,
  },
];

const Testimonial = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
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
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-white mb-4">
            Guest <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#49B9FF] to-[#87e4ff]">Experiences</span>
          </h2>

          <p className="text-gray-300 mt-4 max-w-3xl mx-auto text-lg">
            Discover why discerning travelers choose QuickStay for their luxury accommodations
          </p>
        </motion.div>

        {/* Testimonial Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              onHoverStart={() => setActiveIndex(index)}
              className="group cursor-pointer"
            >
              <div className="h-full bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl border border-white/20 p-6 md:p-8 hover:border-[#49B9FF]/50 hover:shadow-[0_30px_60px_rgba(73,185,255,0.15)] transition-all duration-500">

                {/* Top Section */}
                <div className="flex items-center gap-4 mb-6">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-full object-cover bg-gradient-to-br from-[#49B9FF] to-[#1a7cfe] p-1"
                  />

                  <div className="flex-1">
                    <h3 className="font-playfair text-lg font-semibold text-white">
                      {item.name}
                    </h3>

                    <p className="text-gray-400 text-sm mt-1">
                      {item.location}
                    </p>
                  </div>
                </div>

                {/* Stars */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-1 mb-6"
                >
                  {[...Array(item.rating)].map((_, i) => (
                    <motion.img
                      key={i}
                      whileHover={{ scale: 1.2, rotate: 15 }}
                      src={assets.starIconFilled}
                      alt="star"
                      className="w-5 h-5 text-[#49B9FF]"
                    />
                  ))}
                </motion.div>

                {/* Divider */}
                <div className="w-full h-px bg-white/10 mb-6" />

                {/* Review */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-gray-300 text-base leading-relaxed"
                >
                  <span className="text-[#49B9FF] text-2xl mr-1">"</span>
                  {item.review}
                  <span className="text-[#49B9FF] text-2xl ml-1">"</span>
                </motion.p>

                {/* Shine Effect */}
                <div
                  className="absolute top-0 left-0 w-full h-full rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: "linear-gradient(135deg, rgba(73,185,255,0.1) 0%, transparent 50%)",
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="flex justify-center gap-3"
        >
          {testimonials.map((_, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setActiveIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-8 bg-gradient-to-r from-[#49B9FF] to-[#1a7cfe]"
                  : "bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Testimonial;