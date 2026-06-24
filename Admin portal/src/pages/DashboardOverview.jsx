import React, { useEffect, useState } from "react";
import { Users, Dumbbell, Activity, Loader2, DoorOpen } from "lucide-react";
import { supabase } from "../lib/supabase";
import { KpiCard } from "../components/Shared"; // Assuming you kept the Shared components file

export default function DashboardOverview() {
  const [recentRooms, setRecentRooms] = useState([]);
  const [recentGyms, setRecentGyms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch all live bookings when the dashboard loads
  useEffect(() => {
    async function fetchAdminData() {
      try {
        // Fetch Room Bookings
        const { data: roomData } = await supabase
          .from("room_bookings")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(4);

        if (roomData) setRecentRooms(roomData);

        // Fetch Gym Bookings
        const { data: gymData } = await supabase
          .from("gym_bookings")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(4);

        if (gymData) setRecentGyms(gymData);
      } catch (error) {
        console.error("Error fetching admin data:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchAdminData();

    // Optional: Set up an interval to refresh data every 30 seconds for a "live" feel
    const interval = setInterval(fetchAdminData, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-3 gap-6">
        <KpiCard
          title="TODAY's ROOM BOOKINGS"
          value={recentRooms.length}
          subtitle="Active reservations"
          icon={<Users className="w-6 h-6 text-primary" />}
        />
        <KpiCard
          title="TODAY'S GYM SESSIONS"
          value={recentGyms.length}
          subtitle="1st Floor Facility"
          icon={<Dumbbell className="w-6 h-6 text-primary" />}
        />
        <KpiCard
          title="SYSTEM STATUS"
          value="Online"
          subtitle="All services operational"
          subtitleColor="text-secondary"
          icon={<Activity className="w-6 h-6 text-secondary" />}
        />
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-6">
          {/* Recent Room Bookings Table */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 border-t-4 border-t-primary transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
            <h3 className="font-bold text-lg text-slate-800 mb-4 flex items-center">
              <DoorOpen className="w-5 h-5 mr-2 text-slate-500" /> Latest Room
              Reservations
            </h3>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-50 text-slate-500 border-b border-slate-200">
                  <th className="py-3 px-4 font-semibold">Staff</th>
                  <th className="py-3 px-4 font-semibold">Room & Time</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentRooms.map((booking) => (
                  <tr key={booking.id}>
                    <td className="py-3 px-4">
                      <p className="font-medium text-slate-800">
                        {booking.employee_name}
                      </p>
                      <p className="text-[10px] text-slate-500">
                        {booking.department}
                      </p>
                    </td>
                    <td className="py-3 px-4">
                      <p className="text-slate-700">{booking.room_name}</p>
                      <p className="text-xs text-slate-500">
                        {new Date(booking.booking_date).toLocaleDateString()} •{" "}
                        {booking.time_slot}
                      </p>
                    </td>
                    <td className="py-3 px-4">
                      <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-bold">
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {recentRooms.length === 0 && (
                  <tr>
                    <td colSpan="3" className="py-4 text-center text-slate-500">
                      No recent room bookings.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Recent Gym Bookings Table */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 border-t-4 border-t-primary transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
            <h3 className="font-bold text-lg text-slate-800 mb-4 flex items-center">
              <Dumbbell className="w-5 h-5 mr-2 text-slate-500" /> Latest Gym
              Sessions
            </h3>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-50 text-slate-500 border-b border-slate-200">
                  <th className="py-3 px-4 font-semibold">Staff</th>
                  <th className="py-3 px-4 font-semibold">Session Time</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentGyms.map((booking) => (
                  <tr key={booking.id}>
                    <td className="py-3 px-4">
                      <p className="font-medium text-slate-800">
                        {booking.employee_name}
                      </p>
                      <p className="text-[10px] text-slate-500">
                        {booking.department}
                      </p>
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      <p>
                        {new Date(booking.booking_date).toLocaleDateString()}
                      </p>
                      <p className="text-xs font-bold text-slate-500">
                        {booking.time_slot}
                      </p>
                    </td>
                    <td className="py-3 px-4">
                      <span className="bg-secondary/10 text-secondary px-2 py-1 rounded text-xs font-bold">
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {recentGyms.length === 0 && (
                  <tr>
                    <td colSpan="3" className="py-4 text-center text-slate-500">
                      No recent gym bookings.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

