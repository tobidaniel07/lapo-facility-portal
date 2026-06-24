import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  UsersRound,
  Dumbbell,
  Megaphone,
  LogOut,
} from "lucide-react";
import logo from "../assets/Logo.svg";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    {
      id: "dashboard",
      path: "/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    { id: "rooms", path: "/rooms", label: "Room Management", icon: UsersRound },
    { id: "gym", path: "/gym", label: "Gym Management", icon: Dumbbell },
    {
      id: "announcements",
      path: "/announcements",
      label: "Announcements",
      icon: Megaphone,
    },
  ];

  return (
    <aside className="w-64 text-white flex flex-col shadow-xl z-20 bg-[#006837]">
      <div className="py-5 flex flex-col items-center justify-center border-b border-white/10">
        <img
          src={logo}
          alt="LAPO Admin Logo"
          className="w-32 h-auto max-h-16 object-contain mb-1.5"
        />
        <span className="font-semibold text-base tracking-tight text-slate-100">
          Admin Portal
        </span>
      </div>

      <nav className="flex-1 py-4 px-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          // Check if the current URL matches this button's path
          const isActive = location.pathname.includes(item.path);

          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-[#EC8020] text-white shadow-md"
                  : "text-slate-200 hover:text-white hover:bg-white/10"
              }`}
            >
              <Icon
                className={`w-5 h-5 ${isActive ? "text-white" : "text-slate-300"}`}
              />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button className="w-full flex items-center space-x-3 px-4 py-3 text-slate-200 hover:text-red-300 hover:bg-white/10 rounded-xl transition-colors">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
