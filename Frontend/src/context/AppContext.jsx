import axios from "axios";
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useUser, useAuth } from "@clerk/clerk-react";

axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

const AppContext = createContext();

export const AppProvider = ({ children }) => {

  // Currency
  const currency = "₹";

  // React Router
  const navigate = useNavigate();

  // Clerk Auth
  const { user } = useUser();
  const { getToken } = useAuth();

  // States
  const [isOwner, setIsOwner] = useState(false);
  const [showHotelReg, setShowHotelReg] = useState(false);

  const [searchCities, setSearchCities] = useState([
    "Mumbai",
    "Pune",
    "Delhi",
    "Bangalore",
    "Hyderabad",
    "Chennai",
    "Kolkata",
    "Goa",
  ]);

  // Fetch User Data
  const fetchUser = async () => {
    try {

      const token = await getToken();

      const { data } = await axios.get(
        "/api/users",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data.success) {

        setIsOwner(data.role === "hotelOwner");

        if (data.recentSearchedCities) {
          setSearchCities(data.recentSearchedCities);
        }

      } else {

        setTimeout(() => {
          fetchUser();
        }, 5000);

      }

    } catch (error) {
      toast.error(error.message);
    }
  };

  // Fetch User on Login
  useEffect(() => {

    if (user) {
      fetchUser();
    }

  }, [user]);

  // Context Value
  const value = {
    currency,
    navigate,
    user,
    getToken,
    axios,

    isOwner,
    setIsOwner,

    showHotelReg,
    setShowHotelReg,

    searchCities,
    setSearchCities,

    fetchUser,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);