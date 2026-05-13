import { useState } from "react";

const roomsDummyData = [
  {
    id: 1,
    name: "Double Bed",
    facility: "Room Service, Mountain View, Pool Access",
    price: 399,
    available: true,
  },
  {
    id: 2,
    name: "Double Bed",
    facility: "Room Service, Mountain View, Pool Access",
    price: 299,
    available: true,
  },
  {
    id: 3,
    name: "Double Bed",
    facility: "Free WiFi, Free Breakfast, Room Service",
    price: 249,
    available: true,
  },
  {
    id: 4,
    name: "Single Bed",
    facility: "Free WiFi, Room Service, Pool Access",
    price: 199,
    available: true,
  },
];

export default function ListRoom() {
  const [rooms, setRooms] = useState(roomsDummyData);

  const toggleAvailability = (id) => {
    setRooms((prev) =>
      prev.map((room) =>
        room.id === id
          ? { ...room, available: !room.available }
          : room
      )
    );
  };

  return (
    <div className="space-y-6">

      {/* TITLE */}
      <div>
        <h1 className="text-2xl text-black">Room Listings</h1>
        <p className="text-gray-500 mt-1">
          View, edit, or manage all listed rooms. Keep data updated.
        </p>
      </div>

      {/* TABLE CARD */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">

        <div className="overflow-x-auto">

          <table className="w-full text-sm">

            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Facility</th>
                <th className="p-4 text-left">Price</th>
                <th className="p-4 text-left">Status</th>
              </tr>
            </thead>

            <tbody>

              {rooms.map((room) => (
                <tr
                  key={room.id}
                  className="border-t text-gray-500 hover:bg-gray-50 transition"
                >

                  <td className="p-4 font-medium">{room.name}</td>

                  <td className="p-4 text-gray-600 max-w-xs truncate">
                    {room.facility}
                  </td>

                  <td className="p-4">₹{room.price}</td>

                  <td className="p-4">

                    {/* TOGGLE SWITCH */}
                    <label className="relative inline-flex items-center cursor-pointer">

                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={room.available}
                        onChange={() => toggleAvailability(room.id)}
                      />

                      {/* TRACK */}
                      <div className="w-11 h-6 bg-gray-300 rounded-full peer-checked:bg-blue-600 transition"></div>

                      {/* BALL */}
                      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition peer-checked:translate-x-5"></div>

                    </label>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>
    </div>
  );
}