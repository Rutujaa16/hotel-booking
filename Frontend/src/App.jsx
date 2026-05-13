import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import AllRooms from "./pages/AllRooms";
import RoomDetails from "./pages/RoomDetails";
import MyBookings from "./pages/MyBookings";
import Review from "./pages/Review";
import Deals from "./pages/Deals";
import AllOffers from "./pages/AllOffers";
import About from "./pages/About";

import Layout from "./pages/hotelOwner/Layout";
import Dashboard from "./pages/hotelOwner/Dashboard";
import AddRoom from "./pages/hotelOwner/AddRoom";
import ListRoom from "./pages/hotelOwner/ListRoom";
import HotelReg from "./components/HotelReg";

import { Toaster } from "react-hot-toast";
import { useAppContext } from "./context/AppContext";

const App = () => {

  const location = useLocation();

  // Check if current route is owner dashboard
  const isOwnerPath = location.pathname.includes("/owner");
  const {showHotelReg} =useAppContext();

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f7f7]">

      {/* Toast */}
      <Toaster position="top-right" />

      {/* Show Navbar only on User Pages */}
      {!isOwnerPath && <Navbar />}
      {showHotelReg && <HotelReg />}

      <main className="min-h-[70vh]">

        <Routes>

          {/* ================= USER ROUTES ================= */}
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<AllRooms />} />
          <Route path="/rooms/:id" element={<RoomDetails />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/review" element={<Review />} />
          <Route path="/deals" element={<Deals />} />
          <Route path="/offers" element={<AllOffers />} />
          <Route path="/about" element={<About />} />
          
          {/* ================= OWNER ROUTES ================= */}
          <Route path="/owner" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="add-room" element={<AddRoom />} />
            <Route path="list-room" element={<ListRoom />} />
          </Route>

        </Routes>

      </main>

      {/* Show Footer only on User Pages */}
      {!isOwnerPath && <Footer />}

    </div>
  );
};

export default App;