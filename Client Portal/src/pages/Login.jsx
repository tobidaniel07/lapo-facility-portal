import React, { useState } from "react";
import Logo from "../assets/Logo.svg";

export default function Login({ onLogin }) {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("Risk Management");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const userData = { name, department };
    // Save to browser storage so they stay logged in if they refresh
    localStorage.setItem("lapo_user", JSON.stringify(userData));
    onLogin(userData);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white max-w-md w-full rounded-2xl shadow-xl p-8 border border-slate-100 border-t-4 border-t-[#EC8020] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
        <div className="text-center mb-8">
          <img
            src={Logo}
            alt="LAPO CampusLife logo"
            className="mx-auto mb-4 h-16 w-auto"
          />
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Tunji Adebayo"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#EC8020] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">
              Department
            </label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#EC8020] focus:outline-none"
            >
              <option value="Risk Management">Risk Management</option>
              <option value="Human Resources">Human Resources</option>
              <option value="IT Operations">IT Operations</option>
              <option value="Finance">Finance</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#EC8020] text-white font-bold rounded-lg hover:bg-[#CC6B1A] transition"
          >
            Access Portal
          </button>
        </form>
      </div>
    </div>
  );
}