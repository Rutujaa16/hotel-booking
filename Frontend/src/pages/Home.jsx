import { useEffect, useState } from "react";

import Hero from "../components/Hero";
import FeaturedDestination from "../components/FeaturedDestination";
import ExclusiveOffers from "../components/ExclusiveOffers";
import NewsLetter from "../components/NewsLetter";
import Testimonial from "../components/Testimonial";
import { getHotels } from "../services/api";

const Home = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      const { data } = await getHotels();
      setHotels(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Hero />

      <FeaturedDestination hotels={hotels} loading={loading} />

      <ExclusiveOffers />

      <NewsLetter />

      <Testimonial />
    </div>
  );
};

export default Home;