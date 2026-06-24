import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UsersRound,
  Dumbbell,
  Loader2,
  Megaphone,
  AlertCircle,
} from "lucide-react";
import { supabase } from "../lib/supabase";

// Notice we removed setActiveTab from the props!
export default function Dashboard({ currentUser }) {
  const navigate = useNavigate(); // NEW: Hook for routing
  const [nextMeeting, setNextMeeting] = useState(null);
  const [nextGym, setNextGym] = useState(null);
  const [announcement, setAnnouncement] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboardData() {
      if (!currentUser) return;

      try {
        const { data: promoData } = await supabase
          .from("announcements")
          .select("*")
          .eq("is_active", true)
          .order("created_at", { ascending: false })
          .limit(1);

        if (promoData && promoData.length > 0) setAnnouncement(promoData[0]);

        const { data: roomData } = await supabase
          .from("room_bookings")
          .select("*")
          .eq("employee_name", currentUser.name)
          .order("created_at", { ascending: false })
          .limit(1);

        if (roomData && roomData.length > 0) setNextMeeting(roomData[0]);

        const { data: gymData } = await supabase
          .from("gym_bookings")
          .select("*")
          .eq("employee_name", currentUser.name)
          .order("created_at", { ascending: false })
          .limit(1);

        if (gymData && gymData.length > 0) setNextGym(gymData[0]);
      } catch (error) {
        console.error("Error fetching live dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchDashboardData();
  }, [currentUser]);

  const firstName = currentUser?.name?.split(" ")[0] || "User";

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-[#EC8020] rounded-2xl p-8 text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Good Morning, {firstName}.</h1>
        <p className="text-[#FDF3E8] text-sm">
          Here is your live facility summary for today.
        </p>
      </div>

      {/* Live Announcement Banner */}
      {announcement && (
        <div
          className={`p-5 rounded-2xl border-l-4 shadow-sm flex items-start ${
            announcement.priority === "warning"
              ? "bg-[#FDF3E8] border-[#EC8020]"
              : "bg-blue-50 border-blue-500"
          }`}
        >
          {announcement.priority === "warning" ? (
            <AlertCircle className="w-6 h-6 text-[#EC8020] mr-3 shrink-0 mt-0.5" />
          ) : (
            <Megaphone className="w-6 h-6 text-blue-600 mr-3 shrink-0 mt-0.5" />
          )}
          <div>
            <h3
              className={`font-bold text-sm uppercase tracking-wide mb-1 ${
                announcement.priority === "warning"
                  ? "text-[#CC6B1A]"
                  : "text-blue-800"
              }`}
            >
              {announcement.title}
            </h3>
            <p
              className={`text-sm ${announcement.priority === "warning" ? "text-[#CC6B1A]" : "text-blue-700"}`}
            >
              {announcement.message}
            </p>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="flex justify-center items-center py-20 text-[#EC8020]">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Meeting Rooms Widget */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 border-t-4 border-t-[#EC8020] shadow-sm flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
            <div>
              <h3 className="font-bold text-lg text-slate-800 mb-4 flex items-center">
                <UsersRound className="w-5 h-5 text-slate-700" />
                <span className="ml-2">My Next Meeting</span>
              </h3>

              {nextMeeting ? (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <p className="text-xs font-bold text-[#EC8020] mb-1 uppercase">
                    {new Date(nextMeeting.booking_date).toLocaleDateString()} •{" "}
                    {nextMeeting.time_slot}
                  </p>
                  <p className="font-bold text-slate-800">Reserved Space</p>
                  <p className="text-xs text-slate-500 mt-1">
                    {nextMeeting.room_name}
                  </p>
                  <span className="inline-block mt-3 bg-slate-200 text-slate-700 text-[10px] font-bold px-2 py-1 rounded uppercase">
                    Status: {nextMeeting.status}
                  </span>
                </div>
              ) : (
                <div className="p-4 rounded-xl border border-dashed border-slate-300 text-center">
                  <p className="text-sm text-slate-500">
                    No upcoming meetings scheduled.
                  </p>
                </div>
              )}
            </div>
            {/* UPDATED BUTTON ROUTING */}
            <button
              onClick={() => navigate("/rooms")}
              className="mt-6 w-full py-2 bg-slate-900 text-white rounded-lg text-sm font-semibold hover:bg-slate-800 transition"
            >
              Book a New Room
            </button>
          </div>

          {/* Gym Widget */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 border-t-4 border-t-[#EC8020] shadow-sm flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
            <div>
              <h3 className="font-bold text-lg text-slate-800 mb-4 flex items-center">
                <Dumbbell className="w-5 h-5 text-slate-700" />
                <span className="ml-2">My Wellness Session</span>
              </h3>

              {nextGym ? (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <p className="text-xs font-bold text-[#EC8020] mb-1 uppercase">
                    {new Date(nextGym.booking_date).toLocaleDateString()} •{" "}
                    {nextGym.time_slot}
                  </p>
                  <p className="font-bold text-slate-800">1-Hour Gym Session</p>
                  <p className="text-xs text-slate-500 mt-1">
                    1st Floor Wellness Gym
                  </p>
                  <span className="inline-block mt-3 bg-slate-200 text-slate-700 text-[10px] font-bold px-2 py-1 rounded uppercase">
                    Status: {nextGym.status}
                  </span>
                </div>
              ) : (
                <div className="p-4 rounded-xl border border-dashed border-slate-300 text-center">
                  <p className="text-sm text-slate-500">
                    No gym sessions booked.
                  </p>
                </div>
              )}
            </div>
            {/* UPDATED BUTTON ROUTING */}
            <button
              onClick={() => navigate("/gym")}
              className="mt-6 w-full py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-50 transition"
            >
              Manage Gym Schedule
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
