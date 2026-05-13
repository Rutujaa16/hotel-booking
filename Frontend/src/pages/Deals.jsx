import React from "react";
import { Link } from "react-router-dom";
import { FaStar, FaArrowRight } from "react-icons/fa";

import exclusiveOfferCardImg1 from "../assets/exclusiveOfferCardImg1.png";
import exclusiveOfferCardImg2 from "../assets/exclusiveOfferCardImg2.png";
import exclusiveOfferCardImg3 from "../assets/exclusiveOfferCardImg3.png";

const dealsOffers = [
  {
    id: 1,
    title: "Flash Sale - 48 Hours",
    description: "Limited time mega sale on premium rooms",
    expiry: "Expires Today",
    discount: "40% OFF",
    price: "₹3,999",
    image: exclusiveOfferCardImg1,
    rating: 4.5,
  },
  {
    id: 2,
    title: "Buy 3 Nights Get 1 Free",
    description: "Longer stay, bigger savings on your vacation",
    expiry: "Expires Sep 15",
    discount: "25% OFF",
    price: "₹5,999",
    image: exclusiveOfferCardImg2,
    rating: 4.8,
  },
  {
    id: 3,
    title: "Super Saver Weekend",
    description: "Perfect for weekend getaways at unbeatable prices",
    expiry: "Expires Every Sunday",
    discount: "35% OFF",
    price: "₹3,499",
    image: exclusiveOfferCardImg3,
    rating: 4.3,
  },
  {
    id: 4,
    title: "Corporate Group Deals",
    description: "Special discounts for corporate groups and bulk bookings",
    expiry: "Expires Dec 31",
    discount: "45% OFF",
    price: "₹4,499",
    image: exclusiveOfferCardImg1,
    rating: 4.7,
  },
  {
    id: 5,
    title: "Last Minute Deals",
    description: "Book within 24 hours and enjoy instant discounts",
    expiry: "Ongoing",
    discount: "50% OFF",
    price: "₹2,999",
    image: exclusiveOfferCardImg2,
    rating: 4.6,
  },
  {
    id: 6,
    title: "Extended Stay Savings",
    description: "More nights = More savings on your bill",
    expiry: "Expires Nov 30",
    discount: "30% OFF",
    price: "₹4,999",
    image: exclusiveOfferCardImg3,
    rating: 4.9,
  },
  {
    id: 7,
    title: "Loyalty Rewards",
    description: "Exclusive deals for our repeat customers",
    expiry: "Member Only",
    discount: "20% OFF",
    price: "₹6,499",
    image: exclusiveOfferCardImg1,
    rating: 4.4,
  },
  {
    id: 8,
    title: "Off-Season Specials",
    description: "Travel during off-season and save big",
    expiry: "Expires Oct 31",
    discount: "38% OFF",
    price: "₹3,799",
    image: exclusiveOfferCardImg2,
    rating: 4.5,
  },
];

const Deals = () => {
  return (
    <div className="min-h-screen bg-[#f7f7f7] pt-24 pb-16 px-6 md:px-16">
      
      {/* Page Header */}
      <div className="max-w-6xl mx-auto mb-16">
        <h1 className="text-5xl font-playfair font-semibold text-[#222] mb-4">
          Hot Deals & Special Offers
        </h1>
        <p className="text-gray-600 text-lg max-w-3xl">
          Don't miss out on our incredible deals and special offers. Book now
          and save big on your next hotel stay!
        </p>
      </div>

      {/* Deals Grid */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dealsOffers.map((offer) => (
            <Link
              to={`/offers?type=deals&id=${offer.id}`}
              key={offer.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500"
            >
              {/* Image Container */}
              <div className="relative h-[200px] overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                
                {/* Discount Badge */}
                <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-2 rounded-full text-sm font-bold">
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
                            : "text-gray-300"
                        }
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">{offer.rating}</span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-playfair font-semibold text-[#222] mb-2">
                  {offer.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4">
                  {offer.description}
                </p>

                {/* Expiry */}
                <p className="text-xs text-gray-500 mb-4">
                  {offer.expiry}
                </p>

                {/* Price and Button */}
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-[#49B9FF]">
                    {offer.price}
                  </span>
                  <button className="text-[#49B9FF] hover:text-[#3891CC] transition">
                    <FaArrowRight size={18} />
                  </button>
                </div>

              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* View All Button */}
      <div className="max-w-6xl mx-auto mt-16 text-center">
        <Link
          to="/offers?type=deals"
          className="inline-block bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition"
        >
          View All Deals →
        </Link>
      </div>

    </div>
  );
};

export default Deals;
