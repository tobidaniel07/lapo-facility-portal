import React from "react";

export default function Auditorium() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8 max-w-2xl mx-auto text-center space-y-4 border-t-4 border-t-primary transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary text-2xl">
        🏛️
      </div>
      <h3 className="font-bold text-xl text-slate-900">
        HQ Conference Auditorium & Grand Hall
      </h3>
      <p className="text-sm text-slate-500 max-w-md mx-auto">
        This interface acts as the definitive ledger for corporate reservations
        regarding major brand milestones, AGM symposiums, and training
        workshops.
      </p>

      <div className="bg-slate-50 border border-slate-200 text-left p-4 rounded-lg space-y-2 text-xs border-t-4 border-t-primary transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
        <p className="font-semibold text-slate-700">
          📌 Tomorrow's Booked Event Block:
        </p>
        <p className="text-slate-600">
          <strong>Title:</strong> Group Quarterly Review Meeting with Executive
          Management & Board Members
        </p>
        <p className="text-slate-500">
          <strong>Timeline:</strong> 10:00 AM - 02:00 PM (Requires AV setup from
          08:30 AM)
        </p>
      </div>

      <button
        disabled
        className="mt-4 inline-block bg-slate-300 text-slate-600 text-xs font-semibold px-6 py-3 rounded-lg cursor-not-allowed"
      >
        Auditorium Request Panel Locked (Contact Facility HR)
      </button>
    </div>
  );
}

