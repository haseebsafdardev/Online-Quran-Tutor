import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  Home,
  CalendarDays,
  Clock3,
  UserPlus,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import "../../../style/Tutor/Stack/TutorDashboard.css";

export default function TutorDashboard() {
  const navigate = useNavigate();
  const [mobileMenu, setMobileMenu] = useState(false);

  const tabs = [
    { name: "Home", path: "/tutor-dashboard", icon: <Home size={18} /> },
    {
      name: "Schedule",
      path: "/tutor-dashboard/schedule",
      icon: <CalendarDays size={18} />,
    },
    {
      name: "Requests",
      path: "/tutor-dashboard/requests",
      icon: <UserPlus size={18} />,
    },
    {
      name: "History",
      path: "/tutor-dashboard/history",
      icon: <Clock3 size={18} />,
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="tutorDashboardLayout">
      {/* HEADER */}
      <header className="dashboardHeader">
        {/* LEFT */}
        <div className="headerLeft">
          <div className="logoCircle">Q</div>
          <div>
            <h2>Online Quran Tutor</h2>
            <p>Tutor Panel</p>
          </div>
        </div>

        {/* DESKTOP NAV */}
        <nav className="headerNav">
          {tabs.map((tab) => (
            <NavLink
              key={tab.name}
              to={tab.path}
              className={({ isActive }) =>
                isActive ? "headerLink activeHeaderLink" : "headerLink"
              }
            >
              {tab.icon}
              <span>{tab.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* RIGHT ACTIONS */}
        <div className="headerRight">
          <button className="logoutBtn" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>

          {/* MOBILE MENU BUTTON */}
          <button
            className="menuBtn"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      {mobileMenu && (
        <div className="mobileMenu">
          {tabs.map((tab) => (
            <NavLink
              key={tab.name}
              to={tab.path}
              onClick={() => setMobileMenu(false)}
              className={({ isActive }) =>
                isActive ? "mobileLink activeMobileLink" : "mobileLink"
              }
            >
              {tab.icon}
              <span>{tab.name}</span>
            </NavLink>
          ))}

          <button className="mobileLogoutBtn" onClick={handleLogout}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      )}

      {/* CONTENT */}
      <main className="dashboardMainContent">
        <Outlet />
      </main>
    </div>
  );
}
