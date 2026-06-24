import React, { useState, useEffect } from "react";
import {
  Calendar,
  MapPin,
  Users,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";
import { supabase } from "../lib/supabase";

const availableRooms = [
  {
    id: "conf-4",
    name: "Conference Room (4th Floor)",
    capacity: 20,
    floor: "4th Floor",
  },
  {
    id: "conf-5",
    name: "Conference Room (5th Floor)",
    capacity: 15,
    floor: "5th Floor",
  },
];

const timeSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
];

export default function RoomBooking({ currentUser }) {
  const [date, setDate] = useState("");
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [selectedTime, setSelectedTime] = useState("");

  const [bookedSlots, setBookedSlots] = useState([]); // Tracks taken times
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // NEW LOGIC: Watch for date or room changes and fetch conflicts
  useEffect(() => {
    async function fetchAvailability() {
      if (!date || !selectedRoom) {
        setBookedSlots([]);
        return;
      }
      try {
        const { data, error } = await supabase
          .from("room_bookings")
          .select("time_slot")
          .eq("booking_date", date)
          .eq("room_name", selectedRoom.name)
          .neq("status", "Cancelled"); // Ignore cancelled ones so they open up again!

        if (error) throw error;

        // Extract just the array of taken time strings
        const taken = data.map((booking) => booking.time_slot);
        setBookedSlots(taken);

        // If the user previously selected a time that is now taken, clear it
        if (taken.includes(selectedTime)) {
          setSelectedTime("");
        }
      } catch (error) {
        console.error("Error checking availability:", error);
      }
    }

    fetchAvailability();
  }, [date, selectedRoom]);

  const handleBooking = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const { data, error } = await supabase.from("room_bookings").insert([
        {
          employee_name: currentUser.name,
          department: currentUser.department,
          booking_date: date,
          room_name: selectedRoom.name,
          time_slot: selectedTime,
        },
      ]);

      if (error) throw error;

      setIsSuccess(true);

      setTimeout(() => {
        setIsSuccess(false);
        setDate("");
        setSelectedRoom(null);
        setSelectedTime("");
      }, 3000);
    } catch (error) {
      console.error("Error saving booking:", error);
      setErrorMsg(
        "Failed to connect to the server. Please check your database connection.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800">
          Book a Meeting Room
        </h2>
        <p className="text-slate-500">
          Reserve a space on the 4th or 5th floor.
        </p>
      </div>

      {isSuccess ? (
        <div className="bg-[#FDF3E8] border border-[#FCE4CF] rounded-2xl p-8 text-center flex flex-col items-center border-t-4 border-t-[#EC8020] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
          <CheckCircle className="w-16 h-16 text-[#EC8020] mb-4" />
          <h3 className="text-xl font-bold text-slate-800">
            Booking Confirmed!
          </h3>
          <p className="text-slate-600 mt-2">
            Your room reservation has been saved to the system.
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleBooking}
          className="space-y-8 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm border-t-4 border-t-[#EC8020] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg"
        >
          {errorMsg && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm flex items-start border border-red-100">
              <AlertTriangle className="w-5 h-5 mr-2 shrink-0" />
              <p>{errorMsg}</p>
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Select Date
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EC8020]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              Select Room
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {availableRooms.map((room) => (
                <div
                  key={room.id}
                  onClick={() => setSelectedRoom(room)}
                  className={`cursor-pointer border rounded-xl p-4 transition-all border-t-4 border-t-[#EC8020] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${
                    selectedRoom?.id === room.id
                      ? "border-[#EC8020] bg-[#FDF3E8] ring-1 ring-[#EC8020]"
                      : "border-slate-200 hover:border-[#FCE4CF]"
                  }`}
                >
                  <p className="font-bold text-slate-800">{room.name}</p>
                  <div className="flex items-center text-xs text-slate-500 mt-2 space-x-3">
                    <span className="flex items-center">
                      <Users className="w-3 h-3 mr-1" /> {room.capacity}
                    </span>
                    <span className="flex items-center">
                      <MapPin className="w-3 h-3 mr-1" /> {room.floor}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedRoom && (
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">
                Available Time Slots
              </label>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                {timeSlots.map((time) => {
                  // NEW: Check if this specific time string is inside our bookedSlots array
                  const isBooked = bookedSlots.includes(time);

                  return (
                    <button
                      key={time}
                      type="button"
                      disabled={isBooked}
                      onClick={() => !isBooked && setSelectedTime(time)}
                      className={`py-2 px-3 text-sm rounded-lg font-medium border transition-colors ${
                        isBooked
                          ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed line-through"
                          : selectedTime === time
                            ? "bg-slate-900 text-white border-slate-900"
                            : "bg-white text-slate-600 border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      {time}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-100">
            <button
              type="submit"
              disabled={!date || !selectedRoom || !selectedTime || isSubmitting}
              className="w-full py-3 bg-[#EC8020] text-white rounded-lg font-bold shadow-md hover:bg-[#CC6B1A] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isSubmitting
                ? "Connecting to Database..."
                : "Confirm Reservation"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}