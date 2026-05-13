import React, { useState } from "react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";
import toast from "react-hot-toast";

const NewsLetter = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async () => {
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success("Successfully subscribed!");
      setEmail("");
    } catch (error) {
      toast.error("Subscription failed");
    } finally {
      setIsLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <div className="relative flex justify-center px-6 py-24 bg-black overflow-hidden">

      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#49B9FF]/10 via-black to-black pointer-events-none" />

      <motion.div
        className="absolute top-1/2 right-0 w-96 h-96 rounded-full bg-[#49B9FF]/20 blur-3xl"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <motion.div
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-white/10 blur-3xl"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="w-full max-w-4xl rounded-2xl px-6 md:px-16 py-16 md:py-20 text-white text-center relative z-10 border border-white/10 shadow-2xl"
        style={{
          background: "rgba(255, 255, 255, 0.05)",
          backdropFilter: "blur(20px)",
        }}
      >

        {/* Decorative Elements */}
        <motion.div
          className="absolute top-0 left-1/4 w-20 h-20 rounded-full bg-[#49B9FF]/30 blur-2xl"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-white mb-4"
        >
          Stay Updated with <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#49B9FF] to-[#87e4ff]">Exclusive Deals</span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-300 mt-4 text-lg max-w-2xl mx-auto leading-relaxed"
        >
          Get exclusive hotel deals, travel inspiration, and special offers delivered directly to your inbox. Be the first to know about our latest luxury properties.
        </motion.p>

        {/* Input + Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-10"
        >

          {/* Input */}
          <motion.input
            whileFocus={{ boxShadow: "0 0 20px rgba(73,185,255,0.3)" }}
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSubscribe()}
            className="w-full sm:flex-1 bg-white/10 border border-white/20 hover:border-[#49B9FF]/50 px-5 py-4 rounded-xl outline-none text-white placeholder:text-gray-400 backdrop-blur-md transition-all duration-300 text-base"
          />

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSubscribe}
            disabled={isLoading}
            className="flex items-center justify-center gap-2 group bg-gradient-to-r from-[#49B9FF] to-[#1a7cfe] hover:shadow-[0_20px_50px_rgba(73,185,255,0.3)] px-8 py-4 rounded-xl font-semibold transition-all duration-300 w-full sm:w-auto whitespace-nowrap disabled:opacity-50"
          >

            {isLoading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
            ) : (
              <>
                Subscribe
                <motion.img
                  src={assets.arrowIcon}
                  alt="arrow-icon"
                  className="w-4 invert group-hover:translate-x-1 transition-all"
                  whileHover={{ x: 2 }}
                />
              </>
            )}

          </motion.button>

        </motion.div>

        {/* Bottom Text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-gray-400 mt-8 text-sm"
        >
          ✓ No spam, just curated travel deals. Unsubscribe anytime.
        </motion.p>

      </motion.div>
    </div>
  );
};

export default NewsLetter;