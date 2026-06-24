import React, { useEffect, useState } from "react";
import { DoorOpen, Check, X, Loader2 } from "lucide-react";
import { supabase } from "../lib/supabase";

export default function RoomManager() {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null); // Tracks which row is updating

  // Fetch all bookings
  const fetchBookings = async () => {
    try {
      const { data, error } = await supabase
        .from("room_bookings")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setBookings(data || []);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // Update booking status
  const handleStatusUpdate = async (id, newStatus) => {
    setActionLoading(id);
    try {
      const { error } = await supabase
        .from("room_bookings")
        .update({ status: newStatus })
        .eq("id", id);

      if (error) throw error;

      // Refresh the list to show the new status
      await fetchBookings();
    } catch (error) {
      console.error(`Error updating to ${newStatus}:`, error);
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="font-bold text-lg text-slate-800 flex items-center">
            <DoorOpen className="w-6 h-6 mr-2 text-primary" />
            Conference Room Ledger
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Manage all 4th and 5th-floor reservations.
          </p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden border-t-4 border-t-primary transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                <th className="py-4 px-6 font-semibold">Employee</th>
                <th className="py-4 px-6 font-semibold">Room details</th>
                <th className="py-4 px-6 font-semibold">Date & Time</th>
                <th className="py-4 px-6 font-semibold">Current Status</th>
                <th className="py-4 px-6 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {bookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-slate-50 transition">
                  <td className="py-4 px-6">
                    <p className="font-bold text-slate-800">
                      {booking.employee_name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {booking.department}
                    </p>
                  </td>
                  <td className="py-4 px-6 font-medium text-slate-700">
                    {booking.room_name}
                  </td>
                  <td className="py-4 px-6 text-slate-600">
                    <p>{new Date(booking.booking_date).toLocaleDateString()}</p>
                    <p className="text-xs font-bold">{booking.time_slot}</p>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        booking.status === "Approved"
                          ? "bg-secondary/10 text-secondary"
                          : booking.status === "Cancelled"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {booking.status || "Pending"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    {actionLoading === booking.id ? (
                      <Loader2 className="w-5 h-5 animate-spin text-primary inline-block" />
                    ) : (
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() =>
                            handleStatusUpdate(booking.id, "Approved")
                          }
                          disabled={booking.status === "Approved"}
                          className="p-1.5 bg-secondary/10 text-secondary hover:bg-secondary/20 rounded-md disabled:opacity-50 transition"
                          title="Approve"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() =>
                            handleStatusUpdate(booking.id, "Cancelled")
                          }
                          disabled={booking.status === "Cancelled"}
                          className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-md disabled:opacity-50 transition"
                          title="Cancel"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}

              {bookings.length === 0 && (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-slate-500">
                    No room bookings found in the database.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

