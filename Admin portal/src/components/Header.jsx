import React from "react";

export default function Header({ activeTab }) {
  return (
    <header className="flex justify-between items-center mb-8 border-b border-slate-200 pb-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          {activeTab === "overview" && "Dashboard Overview"}
          {activeTab === "creche" && "Ground Floor Crèche"}
          {activeTab === "gym" && "8th Floor Wellness Gym"}
          {activeTab === "auditorium" && "Auditorium Booking"}
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          {activeTab === "creche"
            ? "Manage daily attendance and childcare logs."
            : activeTab === "gym"
              ? "Reserve workout slots and view facility capacity."
              : "Enterprise facility monitoring and management."}
        </p>
      </div>
      <div className="flex items-center space-x-4">
        <span className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-xs font-semibold flex items-center shadow-sm">
          <span className="w-2 h-2 bg-secondary rounded-full mr-2"></span>{" "}
          System Live
        </span>
      </div>
    </header>
  );
}
