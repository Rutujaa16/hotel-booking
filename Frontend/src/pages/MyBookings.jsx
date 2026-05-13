import React from "react";
import { MapPin, Users } from "lucide-react";

const MyBookings = () => {

  const bookings = [

    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
      name: "Crystal Waters Resort",
      room: "Single Bed",
      location: "Night Sky Parkway, AZ, USA",
      guests: 2,
      total: 200,
      checkIn: "September 20, 2025",
      checkOut: "September 26, 2025",
      status: "Paid",
    },

    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
      name: "The Grand Resort",
      room: "Single Bed",
      location: "Los Angeles, California, USA",
      guests: 2,
      total: 299,
      checkIn: "September 20, 2025",
      checkOut: "September 26, 2025",
      status: "Unpaid",
    },

    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop",
      name: "The Grand Resort",
      room: "Single Bed",
      location: "Los Angeles, California, USA",
      guests: 2,
      total: 299,
      checkIn: "September 20, 2025",
      checkOut: "September 26, 2025",
      status: "Paid",
    },

  ];

  return (

    <div className="pt-28 px-6 md:px-16 lg:px-24 bg-[#f6f6f6] min-h-screen">

      {/* Heading */}

      <div>

        <h1 className="text-4xl font-serif font-semibold text-[#2d2d2d]">

          My Bookings

        </h1>

        <p className="text-gray-500 mt-4 text-sm max-w-xl leading-6">

          Easily manage your past, current, and upcoming hotel
          reservations in one place. Plan your trips seamlessly
          with just a few clicks

        </p>

      </div>

      {/* Table Header */}

      <div className="hidden md:grid grid-cols-[2fr_1fr_1fr] mt-12 pb-4 border-b text-sm font-semibold text-[#2d2d2d]">

        <p>Hotels</p>

        <p>Date & Timings</p>

        <p>Payment</p>

      </div>

      {/* Booking Cards */}

      <div>

        {bookings.map((booking) => (

          <div
            key={booking.id}
            className="grid md:grid-cols-[2fr_1fr_1fr] gap-8 py-6 border-b items-center"
          >

            {/* LEFT */}

            <div className="flex gap-5">

              <img
                src={booking.image}
                alt=""
                className="w-[145px] h-[98px] rounded-md object-cover"
              />

              <div>

                <div className="flex items-center gap-2 flex-wrap">

                  <h2 className="text-[20px] font-serif text-[#2d2d2d]">

                    {booking.name}

                  </h2>

                  <span className="text-xs text-gray-500">

                    ({booking.room})

                  </span>

                </div>

                {/* Location */}

                <div className="flex items-center gap-2 mt-2 text-gray-500 text-sm">

                  <MapPin size={14} />

                  <p>{booking.location}</p>

                </div>

                {/* Guests */}

                <div className="flex items-center gap-2 mt-1 text-gray-500 text-sm">

                  <Users size={14} />

                  <p>Guests: {booking.guests}</p>

                </div>

                {/* Total */}

                <p className="mt-2 text-[15px] font-medium text-[#2d2d2d]">

                  Total: ${booking.total}

                </p>

              </div>

            </div>

            {/* CENTER */}

            <div className="flex gap-12 text-sm">

              <div>

                <p className="font-semibold text-[#2d2d2d]">

                  Check-In:

                </p>

                <p className="text-gray-500 mt-2">

                  {booking.checkIn}

                </p>

              </div>

              <div>

                <p className="font-semibold text-[#2d2d2d]">

                  Check-Out:

                </p>

                <p className="text-gray-500 mt-2">

                  {booking.checkOut}

                </p>

              </div>

            </div>

            {/* RIGHT */}

            <div>

              <div className="flex items-center gap-2">

                <div
                  className={`w-3 h-3 rounded-full ${
                    booking.status === "Paid"
                      ? "bg-green-500"
                      : "bg-red-500"
                  }`}
                ></div>

                <p
                  className={`text-sm ${
                    booking.status === "Paid"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >

                  {booking.status}

                </p>

              </div>

              {booking.status === "Unpaid" && (

                <button className="mt-4 border border-gray-400 px-6 py-2 rounded-full text-sm hover:bg-black hover:text-white transition">

                  Pay now

                </button>

              )}

            </div>

          </div>

        ))}

      </div>

    </div>

  );
};

export default MyBookings;