/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import "../../../style/Student/Tab/Classes.css";

import { ipconfig, Image_URL } from "../../../config";
import { useAuth } from "../../../context/Auth";
import { useNavigate } from "react-router-dom";

export default function Classes() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [classesList, setClassesList] = useState([]);

  useEffect(() => {
    if (user?.userID) {
      fetchClasses();
    }
  }, [user?.userID]);

  const fetchClasses = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${ipconfig}Classes/getClassesByStudent?studentID=${user?.userID}`
      );

      if (response.ok) {
        const result = await response.json();
        setClassesList(result?.data || []);
      }
    } catch (error) {
      console.log("Fetch Classes Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString();
  };

  const joinClass = (id) => {
    navigate(`/class/${id}`);
  };

  return (
    <div className="classes-page">

      {/* HEADER */}
      <div className="classes-header">

        <div>
          <h1>Weekly Classes</h1>
          <p>Manage and join your Quran learning sessions</p>
        </div>

        <div className="user-avatar">
          {user?.name?.charAt(0)?.toUpperCase() || "S"}
        </div>

      </div>

      {/* LOADING */}
      {loading && (
        <div className="loading-overlay">
          <div className="loader-box">
            <div className="spinner"></div>
            <p>Loading Classes...</p>
          </div>
        </div>
      )}

      {/* EMPTY */}
      {!loading && classesList.length === 0 && (
        <div className="empty-state">
          <h3>No Classes Found</h3>
          <p>Your scheduled classes will appear here</p>
        </div>
      )}

      {/* LIST */}
      <div className="classes-container">

        {classesList.map((item) => (
          <div key={item.ClassID} className="class-card">

            {/* LEFT */}
            <div className="left-section">

              <img
                src={`${Image_URL}${item?.tutorProfileImage}`}
                alt="Tutor"
                className="avatar"
              />

              <div className="class-info">

                <h3>{item?.tutorName}</h3>

                <p className="subject-text">
                  {item?.subjectName} • {item?.dayName}
                </p>

                <p className="lesson-text">
                  {item?.lessonName}
                </p>

                <div className="meta-row">
                  <span>{formatDate(item?.ClassDate)}</span>

                  <span>
                    {item?.startTime?.slice(0, 5)} -{" "}
                    {item?.endTime?.slice(0, 5)}
                  </span>
                </div>

              </div>
            </div>

            {/* RIGHT */}
            <div className="right-section">

              <span className="status-badge">
                Scheduled
              </span>

              <button
                className="join-btn"
                onClick={() => joinClass(item.ClassID)}
              >
                Join Class
              </button>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}