import React from "react";
import { Link } from "react-router-dom";
import { FaStar, FaArrowRight } from "react-icons/fa";

import exclusiveOfferCardImg1 from "../assets/exclusiveOfferCardImg1.png";
import exclusiveOfferCardImg2 from "../assets/exclusiveOfferCardImg2.png";
import exclusiveOfferCardImg3 from "../assets/exclusiveOfferCardImg3.png";

const reviewOffers = [
  {
    id: 1,
    title: "Summer Package",
    description: "Enjoy a complimentary night and daily breakfast",
    expiry: "Expires Aug 31",
    discount: "25% OFF",
    price: "₹5,999",
    image: exclusiveOfferCardImg1,
    rating: 4.5,
  },
  {
    id: 2,
    title: "Romantic Getaway",
    description: "Special couples package including spa treatment",
    expiry: "Expires Sep 20",
    discount: "20% OFF",
    price: "₹7,499",
    image: exclusiveOfferCardImg2,
    rating: 4.8,
  },
  {
    id: 3,
    title: "Early Bird Special",
    description: "Book 60 days in advance and save on your stay",
    expiry: "Expires Aug 31",
    discount: "20% OFF",
    price: "₹4,999",
    image: exclusiveOfferCardImg3,
    rating: 4.3,
  },
  {
    id: 4,
    title: "Winter Delight",
    description: "Cozy stay with fireplace access and hot beverages",
    expiry: "Expires Dec 25",
    discount: "30% OFF",
    price: "₹6,499",
    image: exclusiveOfferCardImg1,
    rating: 4.7,
  },
  {
    id: 5,
    title: "Family Fun Package",
    description: "Family package with kids stay free and activities included",
    expiry: "Expires Sep 30",
    discount: "35% OFF",
    price: "₹8,999",
    image: exclusiveOfferCardImg2,
    rating: 4.6,
  },
  {
    id: 6,
    title: "Anniversary Special",
    description: "Celebrate your special day with champagne and dinner",
    expiry: "Expires Oct 15",
    discount: "15% OFF",
    price: "₹9,999",
    image: exclusiveOfferCardImg3,
    rating: 4.9,
  },
];

const Review = () => {
  return (
    <div className="min-h-screen bg-[#05101f] text-white pt-28 pb-16 px-6 md:px-16">

      {/* Header */}
      <div className="max-w-6xl mx-auto mb-16">
        <h1 className="text-5xl font-playfair font-semibold mb-4">
          Guest Reviews & Exclusive Offers
        </h1>
        <p className="text-gray-300 text-lg max-w-3xl">
          Discover what our guests have to say and enjoy exclusive offers
          curated from real experiences.
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {reviewOffers.map((offer) => (
          <Link
            to={`/offers?type=review&id=${offer.id}`}
            key={offer.id}
            className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-md transition duration-500 hover:scale-[1.02] hover:bg-white/10 hover:shadow-[0_0_25px_rgba(34,211,238,0.15)]"
          >

            {/* Image */}
            <div className="relative h-[200px] overflow-hidden">
              <img
                src={offer.image}
                alt={offer.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500 brightness-90 group-hover:brightness-110"
              />

              <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-2 rounded-full text-sm font-bold">
                {offer.discount}
              </div>
            </div>

            {/* Content */}
            <div className="p-6">

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      size={16}
                      className={
                        i < Math.floor(offer.rating)
                          ? "text-yellow-400"
                          : "text-gray-500"
                      }
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-300">{offer.rating}</span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-playfair font-semibold mb-2">
                {offer.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-4">
                {offer.description}
              </p>

              {/* Expiry */}
              <p className="text-xs text-gray-500 mb-4">
                {offer.expiry}
              </p>

              {/* Price + Button */}
              <div className="flex items-center justify-between">

                <span className="text-xl font-bold text-cyan-400">
                  {offer.price}
                </span>

                <button className="text-cyan-400 hover:text-cyan-200 transition hover:scale-110">
                  <FaArrowRight size={18} />
                </button>

              </div>

            </div>
          </Link>
        ))}

      </div>

      {/* Button */}
      <div className="max-w-6xl mx-auto mt-16 text-center">
        <Link
          to="/offers?type=review"
          className="inline-block bg-cyan-500/90 text-white px-8 py-3 rounded-lg font-semibold hover:bg-cyan-400 transition hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]"
        >
          View All Review Offers →
        </Link>
      </div>

    </div>
  );
};

export default Review;