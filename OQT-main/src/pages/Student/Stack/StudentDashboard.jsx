import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaCalendarAlt,
  FaHistory,
  FaBook,
  FaUserCircle,
  FaMosque,
} from "react-icons/fa";

import { useAuth } from "../../../context/Auth";

import StudentHomeDashboard from "../Tab/StudentHomeDashboard";
import Tutor from "../Tab/Tutors";
import Schedule from "../Tab/Schedule";
import History from "../Tab/History";

import "../../../style/Student/Stack/StudentDashboard.css";

const menu = [
  { name: "Home", path: "", icon: FaHome },
  { name: "Tutors", path: "tutors", icon: FaUsers },
  { name: "Schedule", path: "schedule", icon: FaCalendarAlt },
  { name: "History", path: "history", icon: FaHistory },
];

export default function StudentDashboard() {
  const { user } = useAuth();

  return (
    <div className="islamicLayout">

      {/* ================= SIDEBAR ================= */}
      <aside className="islamicSidebar">

        {/* BRAND */}
        <div className="brandBox">
          <div className="brandIcon">
            <FaMosque />
          </div>

          <div>
            <h2>Online Quran Tutor</h2>
            <p>Learn Quran • Learn Noor</p>
          </div>
        </div>

        {/* USER PANEL */}
        <div className="userPanel">

          <img
            src={user?.studentImage || "https://i.pravatar.cc/100"}
            alt="user"
          />

          <div>
            <h4>{user?.name || "Student"}</h4>
            <p>{user?.email || "student@email.com"}</p>
          </div>

          <button
            className="profileBtn"
          //  onClick={() => (window.location.href = "/profile")}
          >
            <FaUserCircle />
          </button>

        </div>

        {/* MENU */}
        <nav className="menu">

          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={`/student-dashboard/${item.path}`}
                end={item.path === ""}
                className={({ isActive }) =>
                  isActive ? "menuItem active" : "menuItem"
                }
              >
                <Icon className="icon" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}

        </nav>
        {/* LOGOUT */}
<button
  className="logoutBtn"
  onClick={() => (window.location.href = "/login")}
>
  Logout
</button>

        {/* FOOTER */}
        <div className="sidebarFooter">
          <FaBook />
          <p>Seek knowledge from cradle to grave</p>
        </div>

      </aside>

      {/* ================= MAIN AREA ================= */}
      <main className="mainArea">

        <Routes>
          <Route index element={<StudentHomeDashboard />} />
          <Route path="tutors" element={<Tutor />} />
          <Route path="schedule" element={<Schedule />} />
          <Route path="history" element={<History />} />
        </Routes>

      </main>

    </div>
  );
}