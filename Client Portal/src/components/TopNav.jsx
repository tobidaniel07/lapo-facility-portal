import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Bell, LogOut } from "lucide-react";
import logo from "../assets/Logo.svg";

function NavTab({ label, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-5 text-sm font-semibold border-b-2 transition-colors ${
        isActive
          ? "border-[#EC8020] text-[#EC8020]"
          : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
      }`}
    >
      {label}
    </button>
  );
}

export default function TopNav({ currentUser, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Generate initials (e.g., "Tunji Adebayo" -> "TA")
  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center">
          <img
            src={logo}
            alt="LAPO Microfinance Bank"
            className="h-10 w-auto"
          />
        </div>

        <nav className="hidden md:flex space-x-1">
          <NavTab
            label="Dashboard"
            isActive={location.pathname.includes("/dashboard")}
            onClick={() => navigate("/dashboard")}
          />
          <NavTab
            label="Room Booking"
            isActive={location.pathname.includes("/rooms")}
            onClick={() => navigate("/rooms")}
          />
          <NavTab
            label="Gym Booking"
            isActive={location.pathname.includes("/gym")}
            onClick={() => navigate("/gym")}
          />
        </nav>

        <div className="flex items-center space-x-4">
          <button className="text-slate-400 hover:text-[#009444] transition">
            <Bell className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-3 border-l border-slate-200 pl-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-800 leading-none">
                {currentUser.name}
              </p>
              <p className="text-[10px] text-slate-500 mt-1">
                {currentUser.department}
              </p>
            </div>
            <div className="w-9 h-9 bg-slate-200 rounded-full overflow-hidden border border-slate-300 flex items-center justify-center font-bold text-slate-500 text-xs">
              {getInitials(currentUser.name)}
            </div>
            <button
              onClick={onLogout}
              title="Logout"
              className="text-slate-400 hover:text-red-500 transition ml-2"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
