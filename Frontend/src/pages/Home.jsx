import { useEffect, useState } from "react";

import Hero from "../components/Hero";
import FeaturedDestination from "../components/FeaturedDestination";
import ExclusiveOffers from "../components/ExclusiveOffers";
import NewsLetter from "../components/NewsLetter";
import Testimonial from "../components/Testimonial";

const Home = () => {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      const { data } = await API.get("/hotels");

      setHotels(data);

      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <Hero />

      <FeaturedDestination hotels={hotels} />

      <ExclusiveOffers />

      <NewsLetter />

      <Testimonial />
    </div>
  );
};

export default Home;