import { useState } from "react";
import axios from "axios";

const AddHotel = () => {
  const [data, setData] = useState({
    name: "",
    city: "",
    address: "",
    description: "",
    images: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...data,
      images: data.images.split(","), // comma separated URLs
    };

    await axios.post("http://localhost:5000/api/hotels", payload);

    alert("Hotel Added Successfully");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Hotel Name" onChange={handleChange} />
      <input name="city" placeholder="City" onChange={handleChange} />
      <input name="address" placeholder="Address" onChange={handleChange} />
      <input name="description" placeholder="Description" onChange={handleChange} />
      <input name="images" placeholder="Image URLs (comma separated)" onChange={handleChange} />

      <button type="submit">Add Hotel</button>
    </form>
  );
};

export default AddHotel;