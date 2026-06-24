import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import RoomBooking from "./pages/RoomBooking";
import GymBooking from "./pages/GymBooking";
import TopNav from "./components/TopNav"; // Adjust path if your component is elsewhere

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem("lapo_user");
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
    setIsCheckingAuth(false);
  }, []);

  const handleLogin = (userData) => {
    setCurrentUser(userData);
    navigate("/dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("lapo_user");
    setCurrentUser(null);
    navigate("/login");
  };

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-[#EC8020]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-current"></div>
      </div>
    );
  }

  return (
    <Routes>
      {/* Login Route */}
      <Route
        path="/login"
        element={
          currentUser ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Login onLogin={handleLogin} />
          )
        }
      />

      {/* Protected Layout Routes */}
      <Route
        path="/*"
        element={
          currentUser ? (
            <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col">
              <TopNav currentUser={currentUser} onLogout={handleLogout} />

              <main className="flex-1 w-full max-w-6xl mx-auto p-6 md:p-8">
                <Routes>
                  <Route
                    path="/dashboard"
                    element={<Dashboard currentUser={currentUser} />}
                  />
                  <Route
                    path="/rooms"
                    element={<RoomBooking currentUser={currentUser} />}
                  />
                  <Route
                    path="/gym"
                    element={<GymBooking currentUser={currentUser} />}
                  />
                  {/* Redirect any unknown routes back to dashboard */}
                  <Route
                    path="*"
                    element={<Navigate to="/dashboard" replace />}
                  />
                </Routes>
              </main>
            </div>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
    </Routes>
  );
}
