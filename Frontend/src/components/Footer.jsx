import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'

const Footer = () => {

  const [email, setEmail] = useState('')

  const footerLinks = [
    { label: 'Home', href: '#' },
    { label: 'About us', href: '#' },
    { label: 'Contact us', href: '#' },
    { label: 'Privacy policy', href: '#' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (

    <div className="shrink-0 bg-gradient-to-b from-black via-black/95 to-black border-t border-white/10 backdrop-blur-xl">

      <footer className="px-6 md:px-16 lg:px-24 xl:px-32 py-16 md:py-20 w-full text-gray-400 transition-all duration-500">

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between w-full gap-12 md:gap-8 border-b border-white/10 pb-12"
        >

          {/* LEFT */}

          <motion.div variants={itemVariants} className="md:max-w-96">

            <motion.img
              whileHover={{ scale: 1.05 }}
              src={assets.logo}
              alt="logo"
              className='mb-4 h-8 md:h-9 brightness-0 invert cursor-pointer'
            />

            <p className="mt-4 text-sm leading-6 text-gray-400">

              Discover our handpicked selection of exceptional
              properties around the world, offering unparalleled
              luxury and unforgettable experiences.

            </p>

          </motion.div>

          {/* RIGHT */}

          <motion.div variants={itemVariants} className="flex-1 flex flex-col md:flex-row items-start md:justify-end gap-12 md:gap-16">

            {/* COMPANY */}

            <div>

              <h2 className="font-playfair font-semibold mb-6 text-white text-lg">

                Company

              </h2>

              <ul className="text-sm space-y-3">

                {footerLinks.map((link, index) => (
                  <motion.li
                    key={index}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-[#49B9FF] transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}

              </ul>

            </div>

            {/* NEWSLETTER */}

            <motion.div variants={itemVariants} className="w-full md:w-auto">

              <h2 className="font-playfair font-semibold text-white mb-6 text-lg">

                Subscribe

              </h2>

              <div className="text-sm space-y-4">

                <p className="max-w-sm leading-6 text-gray-400">

                  Get exclusive offers and the latest news
                  delivered to your inbox weekly.

                </p>

                <div className="flex items-center gap-2 pt-2 flex-col sm:flex-row">

                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border border-white/20 bg-white/5 backdrop-blur-md text-white placeholder-gray-500 focus:ring-2 ring-[#49B9FF] outline-none w-full h-10 rounded-lg px-4 text-sm transition-all"
                    type="email"
                    placeholder="Enter your email"
                  />

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-[#49B9FF] to-[#1a7cfe] hover:shadow-lg text-white px-6 h-10 rounded-lg text-sm font-semibold transition-all w-full sm:w-auto whitespace-nowrap"
                  >

                    Subscribe

                  </motion.button>

                </div>

              </div>

            </motion.div>

          </motion.div>

        </motion.div>

        {/* BOTTOM */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="pt-8 text-center text-sm text-gray-500"
        >

          <p>© 2026 QuickStay. All rights reserved. Built with ✨ for luxury travelers.</p>

        </motion.div>

      </footer>

    </div>

  )
}

export default Footer