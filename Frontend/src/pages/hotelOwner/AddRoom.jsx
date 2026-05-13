import { useState } from "react";
import { UploadCloud } from "lucide-react";

export default function AddRoom() {
  const [images, setImages] = useState([null, null, null, null]);

  const [formData, setFormData] = useState({
    roomType: "",
    price: "",
    amenities: [],
  });

  const handleImageChange = (index, file) => {
    const newImages = [...images];
    newImages[index] = URL.createObjectURL(file);
    setImages(newImages);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAmenityChange = (amenity) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Room Data:", formData, images);
  };

  const amenitiesList = [
    "Free WiFi",
    "Free Breakfast",
    "Room Service",
    "Mountain View",
    "Pool Access",
  ];

  return (
    <div className="space-y-6">

      {/* TITLE */}
      <div>
        <h1 className="text-2xl text-black">Add Room</h1>
        <p className="text-sm text-gray-500 mt-1">
          Fill in accurate room details, pricing, and amenities.
        </p>
      </div>

      {/* FORM CARD */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm space-y-6 max-w-3xl"
      >

        {/* IMAGE UPLOAD */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">

          {images.map((img, index) => (
            <label
              key={index}
              className="w-full h-28 bg-gray-100 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-gray-200 transition overflow-hidden"
            >
              {img ? (
                <img
                  src={img}
                  alt="preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <>
                  <UploadCloud size={20} className="text-gray-500" />
                  <span className="text-xs text-gray-500 mt-1">Upload</span>
                </>
              )}

              <input
                type="file"
                className="hidden"
                onChange={(e) =>
                  handleImageChange(index, e.target.files[0])
                }
              />
            </label>
          ))}

        </div>

        {/* ROOM TYPE + PRICE */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          <select
            name="roomType"
            value={formData.roomType}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-500 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Select Room Type</option>
            <option>Single Bed</option>
            <option>Double Bed</option>
            <option>Luxury Room</option>
          </select>

          <input
            type="number"
            name="price"
            placeholder="Price / night"
            value={formData.price}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-500 focus:ring-2 focus:ring-blue-500 outline-none"
          />

        </div>

        {/* AMENITIES */}
        <div>

          <p className="text-gray-800 font-medium mb-2">Amenities</p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm text-gray-600">

            {amenitiesList.map((item) => (
              <label key={item} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.amenities.includes(item)}
                  onChange={() => handleAmenityChange(item)}
                />
                {item}
              </label>
            ))}

          </div>

        </div>

        {/* BUTTON */}
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition text-sm"
        >
          Add Room
        </button>

      </form>
    </div>
  );
}