import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { motion } from "framer-motion";

import logo from "../assets/logo.svg";
import menuIcon from "../assets/menuIcon.svg";
import closeIcon from "../assets/closeIcon.svg";
import { useAppContext } from "../context/AppContext";

const Navbar = () => {

  const location = useLocation();

  const { openSignIn } = useClerk();
  const { isSignedIn } = useUser();
  const {user, navigate, isOwner, setShowHotelReg} = useAppContext();


  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Rooms", path: "/rooms" },
    { name: "Deals", path: "/offers" },
    { name: "Reviews", path: "/review" },
    { name: "About", path: "/about" },
  ];

  const [isScrolled, setIsScrolled] = useState(false);

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {

    const handleScroll = () => {

      setIsScrolled(window.scrollY > 10);

    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  // Navbar Style

  const isHomePage = location.pathname === "/";

  const navbarBg =
    isHomePage && !isScrolled
      ? "bg-transparent text-white"
      : "bg-black/40 backdrop-blur-xl text-white border-b border-white/10 shadow-2xl";

  return (

    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full flex items-center justify-between px-6 md:px-16 lg:px-24 py-4 z-50 transition-all duration-500 ${navbarBg}`}
    >

      {/* LOGO */}

      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <Link to="/">
          <img
            src={logo}
            alt="logo"
            className="h-11 w-auto brightness-0 invert quickstay-logo-effect hover:drop-shadow-lg transition-all"
          />
        </Link>
      </motion.div>

      {/* DESKTOP NAV */}

      <div className="hidden md:flex items-center gap-10">

        {navLinks.map((link, index) => (

          <motion.div
            key={index}
            whileHover={{ y: -2 }}
            whileTap={{ y: 0 }}
          >
            <Link
              to={link.path}
              className="relative group text-[15px] font-medium"
            >

              {link.name}

              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-white group-hover:w-full transition-all duration-300"></span>

            </Link>
          </motion.div>

        ))}

        {/* Dashboard */}
        {user && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setIsMenuOpen(false);

              if (isOwner) {
                navigate("/owner");
              } else {
                setShowHotelReg(true);
              }
            }}
            className="border border-white/50 hover:border-white text-white px-5 py-2 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-md transition-all duration-300"
          >
            {isOwner ? "Dashboard" : "List Your Hotel"}
          </motion.button>
        )}

      </div>

      {/* RIGHT SECTION */}

      <div className="hidden md:flex items-center gap-4">

        {!isSignedIn ? (

          <motion.button
            type="button"
            whileHover={{ scale: 1.05, boxShadow: "0 20px 50px rgba(73,185,255,0.3)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openSignIn()}
            className="bg-gradient-to-r from-[#49B9FF] to-[#1a7cfe] text-white px-6 py-2 rounded-full font-medium transition-all duration-300 text-sm shadow-lg"
          >

            Login

          </motion.button>

        ) : (

          <div className="flex items-center gap-4">

            {/* User */}
            <UserButton
              afterSignOutUrl="/"
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10"
                }
              }}
            >
              <UserButton.MenuItems>

                <UserButton.Action
                  label="My Bookings"
                  labelIcon="🧾"
                  onClick={() => navigate("/my-bookings")}
                />

              </UserButton.MenuItems>
            </UserButton>


          </div>

        )}

      </div>

      {/* MOBILE MENU BUTTON */}

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="md:hidden"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >

        <img
          src={isMenuOpen ? closeIcon : menuIcon}
          alt="menu"
          className="h-8 w-8 brightness-0 invert"
        />

      </motion.button>

      {/* MOBILE MENU */}

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{
          opacity: isMenuOpen ? 1 : 0,
          y: isMenuOpen ? 0 : -20,
          pointerEvents: isMenuOpen ? "auto" : "none",
        }}
        transition={{ duration: 0.3 }}
        className={`absolute top-full left-0 w-full bg-black/80 backdrop-blur-xl border-b border-white/10 flex flex-col items-center gap-6 py-8 md:hidden`}
      >

        {navLinks.map((link, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Link
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              className="text-white text-lg hover:text-[#49B9FF] transition-colors"
            >

              {link.name}

            </Link>
          </motion.div>

        ))}

        {user && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setIsMenuOpen(false);

              if (isOwner) {
                navigate("/owner");
              } else {
                setShowHotelReg(true);
              }
            }}
            className="border border-white/50 text-white px-5 py-2 rounded-full bg-white/5 hover:bg-white/10 transition-all"
          >
            {isOwner ? "Dashboard" : "List Your Hotel"}
          </motion.button>
        )}

        {!isSignedIn ? (

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openSignIn()}
            className="bg-gradient-to-r from-[#49B9FF] to-[#1a7cfe] text-white px-6 py-2 rounded-full font-medium w-full max-w-xs"
          >

            Login

          </motion.button>

        ) : (

          <UserButton afterSignOutUrl="/" />

        )}

      </motion.div>

    </motion.nav>

  );
};

export default Navbar;