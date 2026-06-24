import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/DashboardOverview";
import RoomManagement from "./pages/RoomManager";
import GymManagement from "./pages/GymManager";
import Announcements from "./pages/Announcements";

export default function App() {
  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-800">
      <Sidebar />
      <main className="flex-1 p-8 h-screen overflow-y-auto">
        <Routes>
          {/* Automatically redirect the root URL to the dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/rooms" element={<RoomManagement />} />
          <Route path="/gym" element={<GymManagement />} />
          <Route path="/announcements" element={<Announcements />} />
        </Routes>
      </main>
    </div>
  );
}
