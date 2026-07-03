import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useChildrens } from "../../../context/Childrens";
import { Base_URL,Image_URL } from "../../../Config";
import { FaCalendarAlt, FaClock, FaPlay } from "react-icons/fa";
import "../../../style/Guardian/Tab/classes.css";

export default function Classes() {
  const navigate = useNavigate();

  const { selectedChildID, child } = useChildrens();

  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [classesList, setClassesList] = useState([]);

  const getDate = (date) => date?.split("T")[0] || "";

  const convertUtcToUserTime = (utcTimeValue) => {
    if (!utcTimeValue) return "";

    const userTimeZone = child?.timezone;

    try {
      const today = new Date().toISOString().split("T")[0];
      const utcDate = new Date(`${today}T${utcTimeValue}Z`);

      return new Intl.DateTimeFormat("en-US", {
        timeZone: userTimeZone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(utcDate);
    } catch (e) {
      return utcTimeValue;
    }
  };

  const fetchClasses = useCallback(async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${Base_URL}Classes/getClassesByStudent?studentID=${selectedChildID}`
      );

      const result = await response.json();
      setClassesList(result?.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [selectedChildID]);

  useEffect(() => {
    if (selectedChildID) fetchClasses();
  }, [selectedChildID, fetchClasses]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchClasses();
  };

  const renderClassCard = (item, index) => {
    const isLive = false; // same logic as RN

    return (
      <div key={item?.ClassID || index} className="classCard">

        {/* Header */}
        <div className="classHeader">
          <img
            src={`${Image_URL}${item?.tutorProfileImage}`}
            alt="tutor"
            className="avatar"
          />

          <div className="headerInfo">
            <h3>{item?.tutorName || "Unknown Tutor"}</h3>
            <p>
              {item?.subjectName} • {item?.lessonName}
            </p>
          </div>

          <div className={`badge ${isLive ? "live" : "scheduled"}`}>
            {isLive ? "LIVE" : "Scheduled"}
          </div>
        </div>

        <hr />

        {/* Footer Info */}
        <div className="classInfo">
          <div className="infoRow">
            <FaCalendarAlt />
            <span>
              {item?.dayName}, {getDate(item?.ClassDate)}
            </span>
          </div>

          <div className="infoRow">
            <FaClock />
            <span>
              {convertUtcToUserTime(item?.startTime)} -{" "}
              {convertUtcToUserTime(item?.endTime)}
            </span>
          </div>
        </div>

        {/* Join Button */}
        <button className={`joinBtn ${!isLive ? "disabled" : ""}`} disabled={!isLive}>
          {isLive ? "Join Now" : "Class not started"}
          {isLive && <FaPlay />}
        </button>
      </div>
    );
  };

  return (
    <div className="classesContainer">

      {/* Header */}
      <div className="pageHeader">
        <h2>Weekly Schedule</h2>
        <p>Don't miss your upcoming sessions</p>
      </div>

      {/* Refresh */}
      <button className="refreshBtn" onClick={onRefresh}>
        Refresh
      </button>

      {/* Loader */}
      {loading && <div className="loader">Loading...</div>}

      {/* List */}
      <div className="classList">
        {classesList.length > 0 ? (
          classesList.map(renderClassCard)
        ) : (
          <p className="emptyText">No classes found</p>
        )}
      </div>

    </div>
  );
}