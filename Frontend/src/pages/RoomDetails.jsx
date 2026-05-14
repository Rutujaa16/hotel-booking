import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRoomById } from "../services/api";

import {
  Star,
  MapPin,
  Wifi,
  Coffee,
  Utensils,
  ShieldCheck,
  BadgeCheck,
  Heart,
} from "lucide-react";

const RoomDetails = () => {
  const { id } = useParams();

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRoom();
  }, [id]);

  const fetchRoom = async () => {
    try {
      const response = await getRoomById(id);

      setRoom(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // LOADING
  if (loading) {
    return (
      <div className="pt-32 text-center text-2xl">
        Loading...
      </div>
    );
  }

  // NOT FOUND
  if (!room) {
    return (
      <div className="pt-32 text-center text-2xl">
        Room Not Found
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 md:px-8 lg:px-14 bg-[#f7f7f7] text-black min-h-screen">

      {/* TOP */}
      <div className="flex flex-col gap-2">

        <div className="flex items-center gap-3 flex-wrap">

          <h1 className="text-3xl md:text-4xl font-semibold">
            {room.name}
          </h1>

          <span className="bg-orange-500 text-white text-xs px-3 py-1 rounded-full">
            20% OFF
          </span>

        </div>

        {/* RATING */}
        <div className="flex items-center gap-2">

          <div className="flex text-orange-400">
            <Star size={15} fill="currentColor" />
            <Star size={15} fill="currentColor" />
            <Star size={15} fill="currentColor" />
            <Star size={15} fill="currentColor" />
            <Star size={15} fill="currentColor" />
          </div>

          <p className="text-gray-500 text-sm">
            {room.rating || 4.5} ⭐
          </p>

        </div>

        {/* ADDRESS */}
        <div className="flex items-center gap-2 text-gray-500 text-sm">

          <MapPin size={15} />

          <p>
            {room.hotel?.address}
          </p>

        </div>

      </div>

      {/* IMAGES */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-8">

        {/* MAIN IMAGE */}
        <img
          src={room.images?.[0]}
          alt={room.roomType}
          className="w-full h-[320px] object-cover rounded-2xl"
        />

        {/* SIDE IMAGES */}
        <div className="grid grid-cols-2 gap-3">

          {[1, 2, 3, 0].map((index) => (
            <img
              key={index}
              src={room.images?.[index] || room.images?.[0]}
              alt={room.roomType}
              className="w-full h-[155px] object-cover rounded-2xl"
            />
          ))}

        </div>

      </div>

      {/* MAIN */}
      <div className="flex flex-col lg:flex-row gap-8 mt-10">

        {/* LEFT */}
        <div className="flex-1">

          {/* TITLE + PRICE */}
          <div className="flex items-start justify-between flex-wrap gap-4">

            <div>

              <h2 className="text-2xl md:text-3xl font-semibold">
                {room.roomType?.toUpperCase()} Room at {room.hotel?.name}
              </h2>

              {/* FEATURES */}
              <div className="flex flex-wrap gap-3 mt-5">

                <div className="flex items-center gap-2 bg-white border px-4 py-2 rounded-xl text-sm">
                  <Wifi size={16} />
                  <span>Free Wifi</span>
                </div>

                <div className="flex items-center gap-2 bg-white border px-4 py-2 rounded-xl text-sm">
                  <Coffee size={16} />
                  <span>Breakfast</span>
                </div>

                <div className="flex items-center gap-2 bg-white border px-4 py-2 rounded-xl text-sm">
                  <Utensils size={16} />
                  <span>Room Service</span>
                </div>

              </div>

            </div>

            {/* PRICE */}
            <div className="text-right">

              <h1 className="text-3xl font-bold">
                ₹{room.pricePerNight}
                <span className="text-base text-gray-500 font-medium">
                  /night
                </span>
              </h1>

            </div>

          </div>

          {/* DIVIDER */}
          <div className="border-t my-8"></div>

          {/* BOOKING BOX */}
          <div className="bg-white rounded-2xl shadow-sm p-4 flex flex-col md:flex-row justify-between items-center gap-5">

            <div className="flex flex-wrap gap-8">

              <div>
                <p className="font-medium text-sm">
                  Check-In
                </p>

                <p className="text-gray-500 text-sm">
                  Add Date
                </p>
              </div>

              <div>
                <p className="font-medium text-sm">
                  Check-Out
                </p>

                <p className="text-gray-500 text-sm">
                  Add Date
                </p>
              </div>

              <div>
                <p className="font-medium text-sm">
                  Guests
                </p>

                <p className="text-gray-500 text-sm">
                  2 Guests
                </p>
              </div>

            </div>

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-sm transition duration-300">
              Check Availability
            </button>

          </div>

          {/* BENEFITS */}
          <div className="mt-10 flex flex-col gap-6">

            <div className="flex gap-4">
              <ShieldCheck size={20} />

              <div>
                <h3 className="font-semibold text-base">
                  Clean Room
                </h3>

                <p className="text-gray-500 text-sm">
                  A well-maintained and hygienic space.
                </p>
              </div>

            </div>

            <div className="flex gap-4">
              <BadgeCheck size={20} />

              <div>
                <h3 className="font-semibold text-base">
                  Enhanced Cleaning
                </h3>

                <p className="text-gray-500 text-sm">
                  Strict cleaning standards followed.
                </p>
              </div>

            </div>

            <div className="flex gap-4">
              <MapPin size={20} />

              <div>
                <h3 className="font-semibold text-base">
                  Excellent Location
                </h3>

                <p className="text-gray-500 text-sm">
                  Guests rated this location highly.
                </p>
              </div>

            </div>

            <div className="flex gap-4">
              <Heart size={20} />

              <div>
                <h3 className="font-semibold text-base">
                  Smooth Check-In
                </h3>

                <p className="text-gray-500 text-sm">
                  Easy and quick check-in process.
                </p>
              </div>

            </div>

          </div>

          {/* DESCRIPTION */}
          <div className="border-t mt-10 pt-6">

            <p className="text-gray-600 leading-7 text-sm md:text-base">
              {room.description}
            </p>

          </div>

          {/* MAP */}
          <div className="mt-14">

            <h2 className="text-lg font-semibold mb-4">
              Location on map
            </h2>

            <div className="overflow-hidden rounded-2xl border bg-white">

              <iframe
                title="map"
                src={`https://www.google.com/maps?q=${room.hotel?.city || ""}&output=embed`}
                className="w-full h-[420px]"
                loading="lazy"
                allowFullScreen
              ></iframe>

            </div>

          </div>

          {/* REVIEWS */}
<div className="mt-14 border-t pt-10">

  <h2 className="text-lg font-semibold mb-6">
    Reviews
  </h2>

  <div className="flex flex-col gap-6">

    {(room.reviewsData?.length > 0 || room.hotel?.reviewsData?.length > 0) ? (
      (room.reviewsData || room.hotel?.reviewsData).map((review, index) => (
        <div key={index} className="bg-white p-4 rounded-xl shadow-sm">

          <div className="flex items-center justify-between">

            <p className="font-medium">
              {review.name}
            </p>

            <div className="flex text-orange-400">
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
            </div>

          </div>

          <p className="text-gray-500 text-sm mt-2">
            {review.comment}
          </p>

        </div>
      ))
    ) : (
      <p className="text-gray-500 text-sm">
        No reviews yet
      </p>
    )}

  </div>

</div>


        </div>

      </div>

    </div>
  );
};

export default RoomDetails;