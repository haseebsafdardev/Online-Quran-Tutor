/* eslint-disable react-hooks/exhaustive-deps */
import React, { useCallback, useEffect, useState } from "react";
import "../../../style/Tutor//Tab/HomeDashboard.css";

import { ipconfig, Image_URL } from "../../../config";
import { useAuth } from "../../../context/Auth";
import { useNavigate } from "react-router-dom";
import TutorDashboard from "../Stack/TutorDashboard";
import { MdVideocam, MdGroups, MdAccessTime } from "react-icons/md";

export default function HomeDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  // ================= FETCH DATA =================
  const FetchTodayClass = useCallback(async () => {
    try {
      setRefreshing(true);

      const response = await fetch(
        `${ipconfig}Dashboard/getTutorUpcomingClass?UserId=${user?.userID}`,
      );

      if (response.ok) {
        const result = await response.json();
        setDashboardData(result);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setRefreshing(false);
    }
  }, [user?.userID]);

  useEffect(() => {
    if (user?.userID) {
      FetchTodayClass();
    }
  }, [FetchTodayClass]);

  // ================= TIME CONVERT =================
  const convertUtcToUserTime = (utcTimeValue) => {
    if (!utcTimeValue) return "";

    const userTimeZone =
      user?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone;

    try {
      const today = new Date().toISOString().split("T")[0];

      const utcDate = new Date(`${today}T${utcTimeValue}Z`);

      return new Intl.DateTimeFormat("en-US", {
        timeZone: userTimeZone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(utcDate);
    } catch (error) {
      console.log(error);
      return utcTimeValue;
    }
  };

  // ================= CHECK CLASS TIME =================
  // ================= CHECK JOIN TIME =================
  const checkDateAndTime = ({ i }) => {
    const now = new Date();
    const classDate = new Date(i.ClassDate);

    const isSameDate =
      now.getFullYear() === classDate.getFullYear() &&
      now.getMonth() === classDate.getMonth() &&
      now.getDate() === classDate.getDate();

    if (!isSameDate) {
      return true;
    }

    const currentHour = now.getHours();

    const utcTimeStart = convertUtcToUserTime(i.startTime);
    const utcTimeEnd = convertUtcToUserTime(i.endTime);

    const startHour = parseInt(utcTimeStart.split(":")[0], 10);
    const endHour = parseInt(utcTimeEnd.split(":")[0], 10);

    const isInTimeRange = currentHour >= startHour && currentHour < endHour;

    return !(isSameDate && isInTimeRange);
  };

  return (
    <div className="tutor-home-page">
      {/* TOP BAR */}
      <div className="dashboard-topbar">
        <div>
          <h1>Tutor Dashboard</h1>
          <p>Manage your students and upcoming sessions</p>
        </div>

        <button className="refresh-btn" onClick={FetchTodayClass}>
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* TODAY CLASSES */}
      <div className="section-container">
        <div className="section-header">
          <div className="title-row">
            <MdAccessTime className="section-icon" />
            <h2>Today's Classes</h2>
          </div>

          <div className="count-badge">
            {dashboardData?.todaysClasses?.length || 0}
          </div>
        </div>

        <div className="classes-grid">
          {dashboardData?.todaysClasses?.length > 0 ? (
            dashboardData?.todaysClasses?.map((item) => {
              const Check = checkDateAndTime({ i: item });
              console.log(Check);
              return (
                <div key={item?.classId} className="class-card">
                  {/* STUDENT */}
                  <div className="student-top">
                    <img
                      src={`${Image_URL}${item?.studentProfile}`}
                      alt="student"
                      className="student-avatar"
                    />

                    <div className="student-details">
                      <h3>{item?.studentName}</h3>

                      <p>
                        {item?.surahName || ""} • {item?.subject || ""}
                      </p>
                    </div>
                  </div>

                  {/* TIME */}
                  <div className="class-info">
                    <p>
                      <strong>Time:</strong>{" "}
                      {convertUtcToUserTime(item?.startTime)} -{" "}
                      {convertUtcToUserTime(item?.endTime)}
                    </p>

                    <p>
                      <strong>Date:</strong> {item?.classDate}
                    </p>
                  </div>

                  {/* STATUS */}
                  <div className="status-row">
                    <span className="status-badge">{item?.status}</span>
                  </div>

                  {/* BUTTON */}
                  <button
                    // disabled={!Check}
                    onClick={() => navigate(`/class/${item?.classId}`)}
                    className={Check ? "join-btn-disabled" : "join-btn"}
                  >
                    <MdVideocam />

                    {Check ? "Scheduled" : "Join"}
                  </button>
                </div>
              );
            })
          ) : (
            <div className="empty-box">No classes for today</div>
          )}
        </div>
      </div>

      {/* STUDENTS */}
      <div className="students-section">
        <div className="section-header">
          <div className="title-row">
            <MdGroups className="section-icon" />
            <h2>My Students</h2>
          </div>

          <span className="student-count">
            Total: {dashboardData?.TotalStudents || 0}
          </span>
        </div>

        <div className="students-grid">
          {dashboardData?.students?.length > 0 ? (
            dashboardData?.students?.map((item) => (
              <div key={item?.studentId} className="student-card">
                <img
                  src={`${Image_URL}${item?.studentProfile}`}
                  alt="student"
                  className="student-avatar-large"
                />

                <div className="student-card-info">
                  <h3>{item?.studentName}</h3>

                  <p>Location: {item?.studentLocation}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-box">No students linked</div>
          )}
        </div>
      </div>
      <TutorDashboard />
    </div>
  );
}
