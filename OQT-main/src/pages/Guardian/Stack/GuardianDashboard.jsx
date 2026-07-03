import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaCalendarAlt,
  FaBook,
  FaHistory,
} from "react-icons/fa";

import { useChildrens } from "../../../context/Childrens";
import Loader from "../../../components/Loader";
import "../../../style/Guardian/Stack/GuardianDashboard.css";
import { FaPeopleRoof } from "react-icons/fa6";
import HomeScreen from "../Tab/HomeScreen";


export default function GuardianDashboard({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const { fetchChildrens } = useChildrens();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchChildrens(setLoading);
  }, [fetchChildrens]);

  if (loading) {
    return <Loader message="Loading..." />;
  }

  const menuItems = [
    { name: "Home", icon: <FaHome />, path: "/guardian/home" },
    { name: "Schedule", icon: <FaCalendarAlt />, path: "/guardian/schedule" },
    { name: "Tutors", icon: <FaUsers />, path: "/guardian/tutors" },
    // { name: "Classes", icon: <FaBook />, path: "/guardian/classes" },
    { name: "History", icon: <FaHistory />, path: "/guardian/history" },
    { name: "Children Account", icon: <FaPeopleRoof />, path: "/guardian/add-child" },
  ];

  return (
    <div className="dashboardContainer">

      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">Guardian Panel</h2>

        {menuItems.map((item, index) => {
          const active = location.pathname === item.path;

          return (
            <div
              key={index}
              className={`menuItem ${active ? "active" : ""}`}
              onClick={() => navigate(item.path)}
            >
              <span className="icon">{item.icon}</span>
              <span>{item.name}</span>
            </div>
          );
        })}
      </div>

      {/* Content Area */}
      <div className="contentArea">
        <HomeScreen />
      </div>
    </div>
  );
}
