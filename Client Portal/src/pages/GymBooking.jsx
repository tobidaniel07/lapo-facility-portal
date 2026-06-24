import React, { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  CheckCircle,
  AlertTriangle,
  Users,
} from "lucide-react";
import { supabase } from "../lib/supabase";

const gymSlots = ["04:00 PM - 05:00 PM", "05:00 PM - 06:00 PM"];

export default function GymBooking({ currentUser }) {
  const [date, setDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");

  const [slotCounts, setSlotCounts] = useState({}); // NEW: Tracks how many people are in each slot
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [weeklyVisits, setWeeklyVisits] = useState(1);

  const MAX_WEEKLY_VISITS = 3;
  const GYM_CAPACITY = 5; // NEW: The absolute maximum people allowed per hour

  // NEW LOGIC: Fetch live capacity from the database whenever the date changes
  useEffect(() => {
    async function fetchGymCapacity() {
      if (!date) {
        setSlotCounts({});
        return;
      }
      try {
        const { data, error } = await supabase
          .from("gym_bookings")
          .select("time_slot")
          .eq("booking_date", date)
          .neq("status", "Cancelled"); // Count both Pending and Confirmed, just in case!

        if (error) throw error;

        // Tally up the bookings for each time slot
        const counts = {};
        data.forEach((booking) => {
          counts[booking.time_slot] = (counts[booking.time_slot] || 0) + 1;
        });

        setSlotCounts(counts);

        // If they previously selected a slot that is now full, clear their selection
        if (counts[selectedSlot] >= GYM_CAPACITY) {
          setSelectedSlot("");
        }
      } catch (error) {
        console.error("Error fetching gym capacity:", error);
      }
    }

    fetchGymCapacity();
  }, [date, selectedSlot]);

  const handleBooking = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (weeklyVisits >= MAX_WEEKLY_VISITS) {
      setErrorMsg(
        "You have reached your maximum of 3 gym visits for this week.",
      );
      return;
    }

    const selectedDateObj = new Date(date);
    const dayOfWeek = selectedDateObj.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      setErrorMsg(
        "The facility is closed on weekends. Please select a weekday.",
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.from("gym_bookings").insert([
        {
          employee_name: currentUser.name,
          department: currentUser.department,
          booking_date: date,
          time_slot: selectedSlot,
          status: "Pending",
        },
      ]);

      if (error) throw error;

      setIsSuccess(true);
      setWeeklyVisits((prev) => prev + 1);

      setTimeout(() => {
        setIsSuccess(false);
        setDate("");
        setSelectedSlot("");
        // Force a re-fetch of capacity immediately after booking
        setSlotCounts((prev) => ({
          ...prev,
          [selectedSlot]: (prev[selectedSlot] || 0) + 1,
        }));
      }, 3000);
    } catch (error) {
      console.error("Error saving gym booking:", error);
      setErrorMsg("Failed to connect to the server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-slate-800">
          1st Floor Wellness Gym
        </h2>
        <p className="text-slate-500">
          Facility open Monday - Friday (04:00 PM - 06:00 PM).
        </p>
      </div>

      <div className="mb-6 bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between border-t-4 border-t-[#EC8020] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
        <div>
          <p className="text-sm font-bold text-slate-700">
            Your Weekly Allocation
          </p>
          <p className="text-xs text-slate-500">Maximum 3 sessions per week</p>
        </div>
        <div className="flex space-x-1">
          {[1, 2, 3].map((num) => (
            <div
              key={num}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                num <= weeklyVisits
                  ? "bg-[#EC8020] text-white"
                  : "bg-slate-100 text-slate-400"
              }`}
            >
              {num}
            </div>
          ))}
        </div>
      </div>

      {isSuccess ? (
        <div className="bg-[#FDF3E8] border border-[#FCE4CF] rounded-2xl p-8 text-center flex flex-col items-center border-t-4 border-t-[#EC8020] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
          <CheckCircle className="w-16 h-16 text-[#EC8020] mb-4" />
          <h3 className="text-xl font-bold text-slate-800">Request Sent!</h3>
          <p className="text-slate-600 mt-2">
            Your gym session is pending admin approval.
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleBooking}
          className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6 border-t-4 border-t-[#EC8020] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg"
        >
          {errorMsg && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm flex items-start border border-red-100">
              <AlertTriangle className="w-5 h-5 mr-2 shrink-0" />
              <p>{errorMsg}</p>
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Select Weekday
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="date"
                required
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setErrorMsg("");
                }}
                className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EC8020]"
              />
            </div>
          </div>

          {date && (
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Available Time Slots
              </label>
              <div className="space-y-3">
                {gymSlots.map((slot) => {
                  const currentCount = slotCounts[slot] || 0;
                  const isFull = currentCount >= GYM_CAPACITY;

                  return (
                    <div
                      key={slot}
                      onClick={() => !isFull && setSelectedSlot(slot)}
                      className={`flex items-center justify-between p-4 border rounded-xl transition-all border-t-4 border-t-[#EC8020] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${
                        isFull
                          ? "bg-slate-50 border-slate-200 opacity-60 cursor-not-allowed"
                          : selectedSlot === slot
                            ? "border-[#EC8020] bg-[#FDF3E8] cursor-pointer"
                            : "border-slate-200 hover:border-[#FCE4CF] cursor-pointer"
                      }`}
                    >
                      <div className="flex flex-col">
                        <span
                          className={`flex items-center font-medium ${isFull ? "text-slate-500 line-through" : "text-slate-800"}`}
                        >
                          <Clock className="w-4 h-4 mr-3 text-slate-400" />
                          {slot}
                        </span>
                        {/* Live Capacity Indicator */}
                        <span className="flex items-center text-xs font-bold mt-1 ml-7">
                          <Users className="w-3 h-3 mr-1" />
                          <span
                            className={
                              isFull ? "text-red-600" : "text-[#EC8020]"
                            }
                          >
                            {isFull
                              ? "FULL"
                              : `${currentCount}/${GYM_CAPACITY} Booked`}
                          </span>
                        </span>
                      </div>

                      <div
                        className={`w-4 h-4 rounded-full border-2 ${
                          isFull
                            ? "border-slate-300"
                            : selectedSlot === slot
                              ? "border-[#EC8020] bg-[#EC8020]"
                              : "border-slate-300"
                        }`}
                      ></div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={
              !date ||
              !selectedSlot ||
              isSubmitting ||
              weeklyVisits >= MAX_WEEKLY_VISITS
            }
            className="w-full py-3 mt-4 bg-slate-900 text-white rounded-lg font-bold shadow-md hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isSubmitting ? "Sending..." : "Request Gym Slot"}
          </button>
        </form>
      )}
    </div>
  );
}