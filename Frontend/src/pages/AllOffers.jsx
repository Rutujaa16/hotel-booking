import React, { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { FaStar, FaArrowRight, FaCheck } from "react-icons/fa";

import exclusiveOfferCardImg1 from "../assets/exclusiveOfferCardImg1.png";
import exclusiveOfferCardImg2 from "../assets/exclusiveOfferCardImg2.png";
import exclusiveOfferCardImg3 from "../assets/exclusiveOfferCardImg3.png";

const allOffers = {
  review: [
    {
      id: 1,
      title: "Summer Package",
      description: "Enjoy a complimentary night and daily breakfast",
      expiry: "Expires Aug 31",
      discount: "25% OFF",
      price: "₹5,999",
      originalPrice: "₹7,999",
      image: exclusiveOfferCardImg1,
      rating: 4.5,
      details: "Stay longer and save more with our Summer Package including breakfast, spa access, and late checkout.",
      benefits: [
        "Complimentary breakfast",
        "Late checkout",
        "Spa access",
        "Free room upgrade subject to availability",
      ],
    },
    {
      id: 2,
      title: "Romantic Getaway",
      description: "Special couples package including spa treatment",
      expiry: "Expires Sep 20",
      discount: "20% OFF",
      price: "₹7,499",
      originalPrice: "₹9,299",
      image: exclusiveOfferCardImg2,
      rating: 4.8,
      details: "Escape with your partner to a luxury stay featuring dinner for two, spa treatments, and romantic room décor.",
      benefits: [
        "Couples spa treatment",
        "Dinner for two",
        "Romantic room setup",
        "Welcome drinks",
      ],
    },
    {
      id: 3,
      title: "Early Bird Special",
      description: "Book 60 days in advance and save on your stay",
      expiry: "Expires Aug 31",
      discount: "20% OFF",
      price: "₹4,999",
      originalPrice: "₹6,199",
      image: exclusiveOfferCardImg3,
      rating: 4.3,
      details: "Plan ahead and enjoy our Early Bird Special with discounted room rates and priority booking benefits.",
      benefits: [
        "Priority booking",
        "Advance price guarantee",
        "Flexible cancellation",
        "Complimentary welcome kit",
      ],
    },
  ],
  deals: [
    {
      id: 1,
      title: "Flash Sale - 48 Hours",
      description: "Limited time mega sale on premium rooms",
      expiry: "Expires Today",
      discount: "40% OFF",
      price: "₹3,999",
      originalPrice: "₹6,499",
      image: exclusiveOfferCardImg1,
      rating: 4.5,
      details: "Grab this flash sale for a luxury stay at an unbeatable price. Available for a limited time only.",
      benefits: [
        "Huge discount",
        "Premium room selection",
        "Flexible dates",
        "Priority check-in",
      ],
    },
    {
      id: 2,
      title: "Buy 3 Nights Get 1 Free",
      description: "Longer stay, bigger savings on your vacation",
      expiry: "Expires Sep 15",
      discount: "25% OFF",
      price: "₹5,999",
      originalPrice: "₹7,999",
      image: exclusiveOfferCardImg2,
      rating: 4.8,
      details: "Enjoy an extra night on us with this extended stay offer, perfect for weekend breaks and mini-vacations.",
      benefits: [
        "Free night",
        "Room service credit",
        "Breakfast included",
        "Late checkout",
      ],
    },
    {
      id: 3,
      title: "Super Saver Weekend",
      description: "Perfect for weekend getaways at unbeatable prices",
      expiry: "Expires Every Sunday",
      discount: "35% OFF",
      price: "₹3,499",
      originalPrice: "₹5,399",
      image: exclusiveOfferCardImg3,
      rating: 4.3,
      details: "Book a weekend escape with major savings and access to premium hotel amenities.",
      benefits: [
        "Weekend discount",
        "Complimentary breakfast",
        "Spa access",
        "Late checkout",
      ],
    },
  ],
};

const AllOffers = () => {
  const [searchParams] = useSearchParams();
  const offerType = searchParams.get("type") || "review";
  const selectedId = searchParams.get("id");

  const offers = allOffers[offerType] || allOffers.review;
  const selectedOffer = selectedId
    ? offers.find((o) => o.id === parseInt(selectedId))
    : null;

  const [isModalOpen, setIsModalOpen] = useState(!!selectedOffer);

  return (
    <div className="min-h-screen bg-[#05101f] text-white pt-28 pb-16 px-6 md:px-16">

      {/* HEADER */}
      <div className="max-w-6xl mx-auto mb-12">
        <h1 className="text-5xl font-playfair font-semibold mb-4">
          {offerType === "deals" ? "All Hot Deals" : "All Exclusive Offers"}
        </h1>

        <div className="flex gap-4 mb-8">

          <Link
            to="/offers?type=review"
            className={`px-6 py-2 rounded-lg font-semibold transition bg-white/5 border border-white/10 hover:bg-white/10 ${
              offerType === "review" ? "text-cyan-300" : "text-gray-300"
            }`}
          >
            Review Offers
          </Link>

          <Link
            to="/offers?type=deals"
            className={`px-6 py-2 rounded-lg font-semibold transition bg-white/5 border border-white/10 hover:bg-white/10 ${
              offerType === "deals" ? "text-green-300" : "text-gray-300"
            }`}
          >
            Deals
          </Link>

        </div>
      </div>

      {/* GRID */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {offers.map((offer) => (
          <div
            key={offer.id}
            onClick={() => setIsModalOpen(true)}
            className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-md cursor-pointer transition duration-500 hover:scale-[1.02] hover:bg-white/10 hover:shadow-[0_0_25px_rgba(34,211,238,0.15)]"
          >

            {/* IMAGE */}
            <div className="relative h-[220px] overflow-hidden">
              <img
                src={offer.image}
                alt={offer.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500 brightness-90 group-hover:brightness-110"
              />

              <div
                className={`absolute top-4 right-4 px-3 py-2 rounded-full text-sm font-bold text-white ${
                  offerType === "deals" ? "bg-green-500" : "bg-red-500"
                }`}
              >
                {offer.discount}
              </div>
            </div>

            {/* CONTENT */}
            <div className="p-6">

              {/* RATING */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      size={14}
                      className={
                        i < Math.floor(offer.rating)
                          ? "text-yellow-400"
                          : "text-gray-500"
                      }
                    />
                  ))}
                </div>
                <span className="text-xs text-gray-300">{offer.rating}</span>
              </div>

              {/* TITLE */}
              <h3 className="text-lg font-playfair font-semibold text-white mb-2">
                {offer.title}
              </h3>

              {/* DESC */}
              <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                {offer.description}
              </p>

              {/* EXPIRY */}
              <p className="text-xs text-gray-400 mb-4">
                {offer.expiry}
              </p>

              {/* PRICE */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl font-bold text-cyan-400">
                  {offer.price}
                </span>
                <span className="text-sm text-gray-500 line-through">
                  {offer.originalPrice}
                </span>
              </div>

              {/* BUTTON */}
              <button
                className={`w-full py-2 rounded-lg font-semibold text-white transition hover:scale-[1.02] ${
                  offerType === "deals"
                    ? "bg-green-500 hover:shadow-[0_0_20px_rgba(34,211,238,0.25)]"
                    : "bg-cyan-500 hover:shadow-[0_0_20px_rgba(34,211,238,0.25)]"
                }`}
              >
                Book Now
              </button>

            </div>
          </div>
        ))}

      </div>

      {/* MODAL */}
      {isModalOpen && selectedOffer && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-[#0b1a2e] text-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >

            {/* HEADER */}
            <div className="sticky top-0 bg-[#0b1a2e] border-b border-white/10 p-6 flex justify-between">
              <h2 className="text-3xl font-playfair">
                {selectedOffer.title}
              </h2>
              <button className="text-gray-300 hover:text-white text-xl">
                ✕
              </button>
            </div>

            {/* CONTENT */}
            <div className="p-6">

              <img
                src={selectedOffer.image}
                className="w-full h-[300px] object-cover rounded-xl mb-6"
              />

              <p className="text-gray-300 mb-6 text-lg">
                {selectedOffer.details}
              </p>

              {/* BENEFITS */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4">
                  What's Included
                </h3>

                <div className="grid md:grid-cols-2 gap-4">
                  {selectedOffer.benefits.map((b, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-lg"
                    >
                      <FaCheck className="text-green-400" />
                      <span className="text-gray-200">{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ACTIONS */}
              <button className="w-full py-3 rounded-lg font-bold bg-cyan-500 hover:shadow-[0_0_20px_rgba(34,211,238,0.3)] transition">
                Book Now
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default AllOffers;