import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { getRooms } from "../services/api";
import { roomsDummyData } from "../assets/assets";
import { assets, cities } from "../assets/assets";

const AllRooms = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { city, checkIn, checkOut, guests } = location.state || {};

  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [selectedPrice, setSelectedPrice] = useState("");

  // Search fields
  const [searchCity, setSearchCity] = useState(city || "");
  const [searchCheckIn, setSearchCheckIn] = useState(checkIn || "");
  const [searchCheckOut, setSearchCheckOut] = useState(checkOut || "");
  const [searchGuests, setSearchGuests] = useState(guests || 2);

  const handleSearch = () => {
    // Update the searchCity and refetch
    setSearchCity(searchCity);
    fetchRooms();
  };

  const fetchRooms = async () => {
    try {
      const response = await getRooms();
      let fetchedRooms = response.data;
      if (searchCity) {
        fetchedRooms = fetchedRooms.filter(room => room.hotel.city === searchCity);
      }
      setRooms(fetchedRooms);
      setFilteredRooms(fetchedRooms);
    } catch (error) {
      console.log("Error fetching rooms:", error);
      let dummyRooms = roomsDummyData;
      if (searchCity) {
        dummyRooms = dummyRooms.filter(room => room.hotel.city === searchCity);
      }
      setRooms(dummyRooms);
      setFilteredRooms(dummyRooms);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, [searchCity]);

  // FILTER LOGIC
  useEffect(() => {
    let updatedRooms = [...rooms];

    if (selectedPrice === "2500-5000") {
      updatedRooms = updatedRooms.filter(
        (room) =>
          room.pricePerNight >= 2500 &&
          room.pricePerNight <= 5000
      );
    }

    if (selectedPrice === "5000-8000") {
      updatedRooms = updatedRooms.filter(
        (room) =>
          room.pricePerNight >= 5000 &&
          room.pricePerNight <= 8000
      );
    }

    if (selectedPrice === "8000-15000") {
      updatedRooms = updatedRooms.filter(
        (room) =>
          room.pricePerNight >= 8000 &&
          room.pricePerNight <= 15000
      );
    }

    setFilteredRooms(updatedRooms);
  }, [selectedPrice, rooms]);

  return (
    <div className="bg-black min-h-screen text-white px-6 md:px-16 py-16">

      {/* HEADING */}
      <div>
        <h1 className="text-5xl font-playfair md:text-6xl md:leading-[2] mb-5">
          Hotel Rooms {searchCity ? `in ${searchCity}` : ''}
        </h1>

        <p className="text-gray-400 mt-5 max-w-2xl text-lg">
          Discover available rooms in your selected destination.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-10 mt-16">

        {/* LEFT SIDE */}
        <div className="flex-1">

          {filteredRooms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              {filteredRooms.map((room) => (
                <div
                  key={room._id}
                  className="bg-[#111] rounded-3xl overflow-hidden border border-gray-800 hover:scale-[1.02] transition"
                >

                  {/* IMAGE */}
                  <img
                    src={room.images?.[0]}
                    alt={room.roomType}
                    className="w-full h-60 object-cover"
                  />

                  {/* CONTENT */}
                  <div className="p-5">

                    <div className="flex justify-between items-center">
                      <h2 className="text-2xl font-semibold">
                        {room.roomType} at {room.hotel.name}
                      </h2>

                      <p className="text-yellow-400">
                        ⭐ 4.5
                      </p>
                    </div>

                    <p className="text-gray-400 mt-2">
                      {room.hotel.city}
                    </p>

                    <p className="text-gray-500 mt-4 line-clamp-2">
                      {room.hotel.address}
                    </p>

                    {/* AMENITIES */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      {room.amenities?.map((item, index) => (
                        <span
                          key={index}
                          className="bg-gray-800 px-3 py-1 rounded-full text-sm"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    {/* PRICE + BUTTON */}
                    <div className="flex items-center justify-between mt-6">

                      <p className="text-3xl font-bold">
                        ₹ {room.pricePerNight}
                        <span className="text-gray-400 text-lg">/night</span>
                      </p>

                      <button
                        onClick={() => navigate(`/rooms/${room._id}`)}
                        className="bg-white text-black px-5 py-2 rounded-xl font-semibold hover:bg-gray-200 transition"
                      >
                        Book Now
                      </button>

                    </div>

                  </div>
                </div>
              ))}

            </div>
          ) : (
            <p className="text-gray-400 text-xl">
              No rooms found in {searchCity}.
            </p>
          )}

        </div>

        {/* RIGHT FILTER */}
        <div className="w-full lg:w-[320px] bg-[#111] p-8 rounded-3xl h-fit border border-gray-800">

          <div className="flex items-center justify-between">
            <h2 className="text-4xl font-semibold">Filters</h2>

            <button
              onClick={() => setSelectedPrice("")}
              className="text-gray-400"
            >
              Clear
            </button>
          </div>

          {/* SEARCH FORM */}
          <div className="mt-10">
            <h3 className="text-2xl font-medium mb-5">Search Options</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Destination</label>
                <select
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-600 px-3 py-2 rounded-lg text-white"
                >
                  {cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Check-in</label>
                <input
                  type="date"
                  value={searchCheckIn}
                  onChange={(e) => setSearchCheckIn(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-600 px-3 py-2 rounded-lg text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Check-out</label>
                <input
                  type="date"
                  value={searchCheckOut}
                  onChange={(e) => setSearchCheckOut(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-600 px-3 py-2 rounded-lg text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Guests</label>
                <input
                  type="number"
                  min={1}
                  value={searchGuests}
                  onChange={(e) => setSearchGuests(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-600 px-3 py-2 rounded-lg text-white"
                />
              </div>
              <button
                onClick={handleSearch}
                className="w-full bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-semibold transition"
              >
                Search
              </button>
            </div>
          </div>

          {/* PRICE FILTER */}
          <div className="mt-10">

            <h3 className="text-2xl font-medium mb-5">
              Price
            </h3>

            <div className="flex flex-col gap-5">

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="price"
                  value="2500-5000"
                  checked={selectedPrice === "2500-5000"}
                  onChange={(e) => setSelectedPrice(e.target.value)}
                />
                ₹2500 to ₹5000
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="price"
                  value="5000-8000"
                  checked={selectedPrice === "5000-8000"}
                  onChange={(e) => setSelectedPrice(e.target.value)}
                />
                ₹5000 to ₹8000
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="price"
                  value="8000-15000"
                  checked={selectedPrice === "8000-15000"}
                  onChange={(e) => setSelectedPrice(e.target.value)}
                />
                ₹8000 to ₹15000
              </label>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default AllRooms;