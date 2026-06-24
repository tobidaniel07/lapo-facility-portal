import React from "react";
import { Megaphone } from "lucide-react";

export default function Announcements() {
  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <h2 className="text-xl font-bold text-slate-800 mb-4">
        Latest Announcements
      </h2>
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex space-x-4 border-t-4 border-t-[#EC8020] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0">
          <Megaphone className="w-5 h-5" />
        </div>
        <div>
          <p className="font-bold text-slate-800">Fire Drill Scheduled</p>
          <p className="text-sm text-slate-500 mt-1">
            Please be advised that a mandatory building evacuation drill will
            occur this Friday at 10:30 AM.
          </p>
          <p className="text-xs text-slate-400 mt-2">
            Posted 2 hours ago by HR
          </p>
        </div>
      </div>
    </div>
  );
}