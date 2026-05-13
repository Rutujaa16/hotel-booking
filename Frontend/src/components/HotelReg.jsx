import React, { useState } from "react";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const HotelReg = () => {

  const {
    setShowHotelReg,
    axios,
    getToken,
  } = useAppContext();

  // Form State
  const [formData, setFormData] = useState({
    hotelName: "",
    phone: "",
    address: "",
    city: "",
  });

  // Handle Input Change
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // Submit Form
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const token = await getToken();

      const { data } = await axios.post(
        "/api/hotels/register",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data.success) {

        toast.success(data.message);

        setShowHotelReg(false);

      } else {

        toast.error(data.message);

      }

    } catch (error) {

      toast.error(error.message);

    }

  };

  return (

    <div className="fixed top-0 bottom-0 left-0 right-0 z-50 flex items-center justify-center bg-black/70 px-4">

      <form
        onSubmit={handleSubmit}
        className="flex bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl"
      >

        {/* Left Image */}

        <img
          src={assets.regImage}
          alt="reg-image"
          className="w-1/2 hidden md:block object-cover"
        />

        {/* Right Side */}

        <div className="relative flex flex-col md:w-1/2 p-8 md:p-10">

          {/* Close Icon */}

          <img
            src={assets.closeIcon}
            alt="close-icon"
            className="absolute top-5 right-5 h-4 w-4 cursor-pointer"
            onClick={() => setShowHotelReg(false)}
          />

          {/* Heading */}

          <h2 className="text-2xl font-semibold text-center text-black mt-4 mb-8">

            Register Your Hotel

          </h2>

          {/* Form Fields */}

          <div className="space-y-5">

            {/* Hotel Name */}

            <div>

              <label className="text-sm text-gray-600">
                Hotel Name
              </label>

              <input
                type="text"
                name="hotelName"
                placeholder="Type here"
                value={formData.hotelName}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 mt-1 outline-none text-black placeholder-gray-400 focus:ring-2 focus:ring-purple-500"
                required
              />

            </div>

            {/* Phone */}

            <div>

              <label className="text-sm text-gray-600">
                Phone
              </label>

              <input
                type="text"
                name="phone"
                placeholder="Type here"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 mt-1 outline-none text-black placeholder-gray-400 focus:ring-2 focus:ring-purple-500"
                required
              />

            </div>

            {/* Address */}

            <div>

              <label className="text-sm text-gray-600">
                Address
              </label>

              <input
                type="text"
                name="address"
                placeholder="Type here"
                value={formData.address}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 mt-1 outline-none text-black placeholder-gray-400 focus:ring-2 focus:ring-purple-500"
                required
              />

            </div>

            {/* City */}

            <div>

              <label className="text-sm text-gray-600">
                City
              </label>

              <select
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 mt-1 outline-none text-black focus:ring-2 focus:ring-purple-500"
                required
              >

                <option value="">
                  Select City
                </option>

                <option value="Mumbai">
                  Mumbai
                </option>

                <option value="Pune">
                  Pune
                </option>

                <option value="Delhi">
                  Delhi
                </option>

              </select>

            </div>

            {/* Button */}

            <button
              type="submit"
              className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition duration-300 font-medium"
            >

              Register

            </button>

          </div>

        </div>

      </form>

    </div>

  );

};

export default HotelReg;