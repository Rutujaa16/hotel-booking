import React from "react";

export default function Dashboard() {
  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl text-gray-800">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">
          Monitor your room listings, track bookings and analyze revenue—all in one place.
        </p>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Bookings</p>
          <h2 className="text-2xl text-gray-500 mt-2">3</h2>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Revenue</p>
          <h2 className="text-2xl text-gray-500 mt-2">$897</h2>
        </div>

      </div>

      {/* TABLE */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">

        <div className="p-4 border-b font-medium text-sm">
          Recent Bookings
        </div>

        <div className="overflow-x-auto">

          <table className="w-full text-sm">

            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-3 text-left">User Name</th>
                <th className="p-3 text-left">Room Name</th>
                <th className="p-3 text-left">Total Amount</th>
                <th className="p-3 text-left">Payment Status</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-t hover:bg-gray-50">

                <td className="p-3 text-gray-500">Great Stack</td>
                <td className="p-3 text-gray-500">Double Bed</td>
                <td className="p-3 text-gray-500">$299</td>

                <td className="p-3">
                  <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs">
                    Completed
                  </span>
                </td>

              </tr>
            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}