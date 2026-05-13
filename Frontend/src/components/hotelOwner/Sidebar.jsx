import { NavLink } from "react-router-dom";
import { LayoutDashboard, PlusSquare, List } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="w-64 fixed top-0 left-0 h-screen bg-white border-r">

      {/* LOGO */}
      <div className="flex items-center gap-2 mb-10">
        <div className="w-8 h-8 bg-black rounded-md"></div>
        <h1 className="text-lg font-semibold text-gray-800">
          QuickStay
        </h1>
      </div>

      {/* MENU */}
      <nav className="flex flex-col gap-2">

        {/* DASHBOARD */}
        <NavLink
          to="/owner"
          end
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-4 rounded-lg text-sm font-medium transition-all ${
              isActive
                ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                : "text-gray-600 hover:bg-gray-100"
            }`
          }
        >
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        {/* ADD ROOM */}
        <NavLink
          to="/owner/add-room"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
              isActive
                ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                : "text-gray-600 hover:bg-gray-100"
            }`
          }
        >
          <PlusSquare size={18} />
          Add Room
        </NavLink>

        {/* LIST ROOM */}
        <NavLink
          to="/owner/list-room"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
              isActive
                ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                : "text-gray-600 hover:bg-gray-100"
            }`
          }
        >
          <List size={18} />
          List Room
        </NavLink>

      </nav>
    </div>
  );
}