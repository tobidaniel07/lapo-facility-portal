import React from "react";
import { gymSchedule } from "../data/mockData";

export default function GymBooking() {
  return (
    <div className="grid grid-cols-3 gap-8">
      <div className="col-span-2 space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white p-6 border border-slate-200 rounded-xl shadow-sm border-t-4 border-t-primary transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">
              Your Active Bookings
            </p>
            <div className="text-3xl font-bold text-slate-900 mb-1">
              2{" "}
              <span className="text-sm font-normal text-slate-500">
                Slots scheduled
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-4">
              Next: Tuesday 07:00 AM
            </p>
          </div>
          <div className="bg-white p-6 border border-slate-200 rounded-xl shadow-sm border-t-4 border-t-primary transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">
              Current Gym Capacity
            </p>
            <div className="flex items-baseline space-x-2 mb-3">
              <span className="text-3xl font-bold text-slate-900">12 / 20</span>
              <span className="bg-secondary/10 text-secondary text-xs font-bold px-2 py-0.5 rounded">
                Stable
              </span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div
                className="bg-secondary h-full"
                style={{ width: "60%" }}
              ></div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden border-t-4 border-t-primary transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
          <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex justify-between items-center">
            <h3 className="font-bold text-slate-800 text-lg">Daily Schedule</h3>
            <span className="text-primary text-sm font-semibold cursor-pointer">
              Today, Oct 24 ▾
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {gymSchedule.map((slot, i) => (
              <div
                key={i}
                className="p-6 flex items-center justify-between hover:bg-slate-50/50 transition"
              >
                <div className="w-1/4">
                  <p className="font-bold text-slate-900">{slot.time}</p>
                  <p className="text-xs text-slate-500">{slot.label}</p>
                </div>
                <div className="w-2/4 px-8">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600 font-medium">
                      Capacity: {slot.capacity}
                    </span>
                    <span
                      className={`font-bold uppercase flex items-center ${slot.statusColor}`}
                    >
                      {slot.status === "High Demand" && "⚠️ "}
                      {slot.status}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className={`${slot.barColor} h-full rounded-full`}
                      style={{ width: slot.fill }}
                    ></div>
                  </div>
                </div>
                <div className="w-1/4 text-right">
                  <button
                    disabled={slot.disabled}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold shadow-sm transition ${slot.disabled ? "bg-slate-200 text-slate-400 cursor-not-allowed" : "bg-primary text-white hover:bg-primary/90"}`}
                  >
                    {slot.button}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-primary text-white p-6 rounded-xl shadow-md relative overflow-hidden border-t-4 border-t-primary transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
          <div className="absolute -right-4 -top-4 opacity-10 text-9xl">🏋️</div>
          <p className="text-[10px] font-bold tracking-widest uppercase mb-2">
            New Equipment
          </p>
          <h4 className="text-lg font-bold leading-tight mb-4 relative z-10">
            Technogym Skillmill arrived on 8th.
          </h4>
          <button className="bg-white text-primary text-xs font-bold px-4 py-2 rounded-full shadow hover:bg-slate-50 transition relative z-10">
            Book Orientation
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 border-t-4 border-t-primary transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
          <h3 className="font-bold text-slate-800 text-lg mb-6 flex items-center space-x-2">
            <span>ⓘ</span> <span>Facility Rules</span>
          </h3>
          <ul className="space-y-6 text-sm">
            <li>
              <p className="font-bold text-slate-800 mb-1">
                🧼 Sanitization Protocol
              </p>
              <p className="text-slate-500 leading-relaxed text-xs">
                Wipe down all equipment after use with the provided
                antibacterial sprays found at stations 1-4.
              </p>
            </li>
            <li>
              <p className="font-bold text-slate-800 mb-1">🧺 Towel Policy</p>
              <p className="text-slate-500 leading-relaxed text-xs">
                Personal gym towels are mandatory. Fresh towels are available at
                the 8th floor reception desk.
              </p>
            </li>
            <li>
              <p className="font-bold text-slate-800 mb-1">⏱ Slot Duration</p>
              <p className="text-slate-500 leading-relaxed text-xs">
                Sessions are limited to 60 minutes during peak hours
                (07:00-09:00 and 17:00-19:00).
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

