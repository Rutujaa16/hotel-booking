import { useState } from "react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function RoomDetail({ hotel }) {
  const { getToken } = useAuth();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [status, setStatus] = useState("idle"); // idle | loading | available | unavailable | error
  const [nights, setNights] = useState(0);
  const [bookingStatus, setBookingStatus] = useState("idle"); // idle | loading | success | error

  const today = new Date().toISOString().split("T")[0];

  const calcNights = (inDate, outDate) => {
    if (!inDate || !outDate) return 0;
    const diff = new Date(outDate) - new Date(inDate);
    return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
  };

  const handleCheckIn = (val) => {
    setCheckIn(val);
    setNights(calcNights(val, checkOut));
    setStatus("idle");
  };

  const handleCheckOut = (val) => {
    setCheckOut(val);
    setNights(calcNights(checkIn, val));
    setStatus("idle");
  };

  const handleCheckAvailability = async () => {
    if (!checkIn || !checkOut) {
      alert("Please select check-in and check-out dates.");
      return;
    }
    if (new Date(checkOut) <= new Date(checkIn)) {
      alert("Check-out must be after check-in.");
      return;
    }

    setStatus("loading");
    setBookingStatus("idle");

    try {
      const res = await axios.get(`${API_BASE}/hotels/${hotel._id}/availability`, {
        params: { checkIn, checkOut, guests },
      });
      setStatus(res.data.available ? "available" : "unavailable");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const handleBookNow = async () => {
    setBookingStatus("loading");
    try {
      const token = await getToken();
      await axios.post(
        `${API_BASE}/bookings`,
        {
          hotelId: hotel._id,
          checkIn,
          checkOut,
          guests,
          totalPrice: hotel.price * nights,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setBookingStatus("success");
    } catch (err) {
      console.error(err);
      setBookingStatus("error");
    }
  };

  const pricePerNight = hotel?.price || 299;
  const totalPrice = pricePerNight * nights;

  const reviews = Array.isArray(hotel?.reviews)
    ? hotel.reviews
    : [
        { name: "Amit", rating: 5, comment: "The room was clean and the service was excellent." },
        { name: "Priya", rating: 4, comment: "Great location and friendly staff. Highly recommended." },
        { name: "Rahul", rating: 4, comment: "Nice property, good food and easy check-in." },
      ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:items-start sm:flex-row sm:items-center sm:justify-between mb-1">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            {hotel?.name || "The Grand Resort"}
            <span className="text-base font-normal text-gray-500 ml-2">(Single Bed)</span>
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {hotel?.city ? `Room details for ${hotel.city}, India` : "Room details from India"}
          </p>
        </div>

        <span className="bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
          20% OFF
        </span>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-2 mb-1">
        <div className="flex text-orange-400 text-sm">{"★".repeat(4)}☆</div>
        <span className="text-sm text-gray-500">200+ reviews</span>
      </div>

      {/* Location */}
      <p className="text-sm text-gray-500 mb-4">📍 {hotel?.address || "Street 1, India"}, {hotel?.city || "India"}</p>

      {/* Images grid */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        <div className="col-span-1 row-span-2 rounded-xl overflow-hidden h-64">
          <img src={hotel?.images?.[0] || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800"} alt="Room" className="w-full h-full object-cover" />
        </div>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="rounded-xl overflow-hidden h-[7.5rem]">
            <img src={hotel?.images?.[i] || `https://images.unsplash.com/photo-163104930726${i}-da0ec9d70304?w=400`} alt={`Room ${i}`} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>

      {/* Description + Price */}
      <div className="flex justify-between items-start mb-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Experience Luxury Like Never Before</h2>
          <div className="flex gap-2 mt-2 flex-wrap">
            {["free wifi", "free breakfast", "room service"].map((a) => (
              <span key={a} className="flex items-center gap-1 border border-gray-200 text-gray-600 text-xs px-3 py-1 rounded-full">
                {a === "free wifi" ? "📶" : a === "free breakfast" ? "☕" : "🛎"} {a}
              </span>
            ))}
          </div>
        </div>
        <p className="text-2xl font-bold text-gray-900 whitespace-nowrap">
          ${pricePerNight}<span className="text-sm font-normal text-gray-500">/day</span>
        </p>
      </div>

      <hr className="my-4 border-gray-200" />

      {/* Booking Card */}
      <div className="border border-gray-200 rounded-2xl p-5 bg-white shadow-sm">
        {/* Date + Guests row */}
        <div className="grid grid-cols-3 divide-x divide-gray-200 mb-4">
          <div className="pr-4">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Check-In</label>
            <input
              type="date"
              min={today}
              value={checkIn}
              onChange={(e) => handleCheckIn(e.target.value)}
              className="w-full text-sm text-gray-800 border-0 outline-none bg-transparent cursor-pointer"
            />
          </div>
          <div className="px-4">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Check-Out</label>
            <input
              type="date"
              min={checkIn || today}
              value={checkOut}
              onChange={(e) => handleCheckOut(e.target.value)}
              className="w-full text-sm text-gray-800 border-0 outline-none bg-transparent cursor-pointer"
            />
          </div>
          <div className="pl-4">
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Guests</label>
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full text-sm text-gray-800 border-0 outline-none bg-transparent cursor-pointer"
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>{n} guest{n > 1 ? "s" : ""}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Nights summary (shows once dates picked) */}
        {nights > 0 && (
          <div className="flex justify-between items-center text-sm text-gray-600 bg-gray-50 rounded-xl px-4 py-3 mb-4">
            <span>${pricePerNight} × {nights} night{nights > 1 ? "s" : ""}</span>
            <span className="font-semibold text-gray-900">${totalPrice.toLocaleString()}</span>
          </div>
        )}

        {/* Check Availability button */}
        {status !== "available" && (
          <button
            onClick={handleCheckAvailability}
            disabled={status === "loading"}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2"
          >
            {status === "loading" ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                Checking...
              </>
            ) : (
              "Check Availability"
            )}
          </button>
        )}

        {/* Unavailable state */}
        {status === "unavailable" && (
          <div className="text-center py-3">
            <p className="text-red-600 font-semibold mb-1">❌ Not available for selected dates</p>
            <p className="text-sm text-gray-500">Try different dates or fewer guests</p>
            <button
              onClick={() => { setStatus("idle"); setCheckIn(""); setCheckOut(""); setNights(0); }}
              className="mt-3 text-sm text-blue-600 underline"
            >
              Clear dates
            </button>
          </div>
        )}

        {/* Available state — show Book Now */}
        {status === "available" && bookingStatus !== "success" && (
          <div>
            <div className="flex items-center gap-2 text-green-700 bg-green-50 rounded-xl px-4 py-2 mb-4 text-sm font-medium">
              ✅ Available for your dates!
            </div>

            {nights > 0 && (
              <div className="space-y-2 text-sm text-gray-600 mb-4 px-1">
                <div className="flex justify-between">
                  <span>${pricePerNight} × {nights} nights</span>
                  <span>${totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-semibold text-gray-900 border-t border-gray-200 pt-2">
                  <span>Total</span>
                  <span>${totalPrice.toLocaleString()}</span>
                </div>
              </div>
            )}

            <button
              onClick={handleBookNow}
              disabled={bookingStatus === "loading"}
              className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-semibold py-3 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2"
            >
              {bookingStatus === "loading" ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Booking...
                </>
              ) : (
                "Book Now"
              )}
            </button>

            <button
              onClick={() => setStatus("idle")}
              className="w-full mt-2 text-sm text-gray-500 hover:text-gray-700 py-2"
            >
              Change dates
            </button>
          </div>
        )}

        {/* Booking success */}
        {bookingStatus === "success" && (
          <div className="text-center py-4">
            <div className="text-4xl mb-2">🎉</div>
            <p className="text-green-700 font-semibold text-lg">Booking Confirmed!</p>
            <p className="text-sm text-gray-500 mt-1">
              {checkIn} → {checkOut} · {guests} guest{guests > 1 ? "s" : ""}
            </p>
            <p className="text-sm font-semibold text-gray-800 mt-1">Total: ${totalPrice.toLocaleString()}</p>
          </div>
        )}

        {/* Error state */}
        {(status === "error" || bookingStatus === "error") && (
          <p className="text-red-500 text-sm text-center mt-3">
            Something went wrong. Please try again.
          </p>
        )}
      </div>

      {/* Location and Reviews */}
      <div className="mt-8 space-y-6">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900 mb-3">Location</h2>
          <p className="text-sm text-gray-600 mb-2">{hotel?.address || "Street 1"}, {hotel?.city || "India"}</p>
          <div className="text-sm text-gray-500">
            <p>{hotel?.city ? `${hotel.city} is one of the most popular destinations in India.` : "Discover the hotel's location and local highlights."}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Reviews</h2>
            <span className="text-sm text-gray-500">{reviews.length} reviews</span>
          </div>
          <div className="space-y-4">
            {reviews.map((review, index) => (
              <div key={index} className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-semibold text-gray-900">{review.name}</p>
                  <span className="text-sm text-yellow-500">{review.rating} ★</span>
                </div>
                <p className="text-sm text-gray-600">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
