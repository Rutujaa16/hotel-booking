import axios from "axios";

const API_BASE = "http://localhost:5000/api";

// Hotels
export const getHotels = async () => {
  return await axios.get(`${API_BASE}/hotels`);
};

export const getHotelById = async (id) => {
  return await axios.get(`${API_BASE}/hotels/${id}`);
};

export const createHotel = async (hotelData) => {
  return await axios.post(`${API_BASE}/hotels`, hotelData);
};

// Rooms
export const getRooms = async () => {
  return await axios.get(`${API_BASE}/rooms`);
};

export const getRoomById = async (id) => {
  return await axios.get(`${API_BASE}/rooms/${id}`);
};

// Bookings
export const createBooking = async (bookingData) => {
  return await axios.post(`${API_BASE}/bookings`, bookingData);
};