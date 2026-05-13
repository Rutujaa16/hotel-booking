import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRoomsByHotel } from "../services/api";

const Rooms = () => {
  const { hotelId } = useParams();
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    const fetchRooms = async () => {
      const res = await getRoomsByHotel(hotelId);
      setRooms(res.data);
    };

    fetchRooms();
  }, [hotelId]);

  return (
    <div>
      <h1>Rooms</h1>

      {rooms.map((room) => (
        <div key={room._id}>
          <h3>{room.name}</h3>
          <p>{room.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Rooms;