/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable no-unused-vars */

import React, { useCallback, useEffect, useMemo, useState } from "react";
import "../../../style/Guardian/Tab/History.css";

import ChildrenHeader from "../../../components/ChildrenHeader";
import { Base_URL, Image_URL } from "../../../config";
import { useChildrens } from "../../../context/Childrens";

import {
  MdCalendarMonth,
  MdAccessTime,
  MdOutlineClose,
  MdOutlineFilterAlt,
  MdOutlineHistoryEdu,
  MdStar,
} from "react-icons/md";

export default function History() {
  const [data, setData] = useState([]);
  const { selectedChildID, child } = useChildrens();

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [average, setAverage] = useState("");

  const statusList = [
    { label: "All", value: "" },
    { label: "Missed", value: "missed" },
    { label: "Completed", value: "completed" },
  ];

  const FetchHistory = useCallback(async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${Base_URL}Students/getHistoryData?userID=${selectedChildID}`,
      );

      if (response.ok) {
        const result = await response.json();
        setAverage(result?.averageScore)
        setData(result?.data || []);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, [selectedChildID]);

  useEffect(() => {
    if (selectedChildID) {
      FetchHistory();
    }
  }, [FetchHistory, selectedChildID]);

  const convertUtcToUserTime = (utcTimeValue) => {
    if (!utcTimeValue) return "";

    const userTimeZone = child?.timezone;

    try {
      const today = new Date().toISOString().split("T")[0];

      const utcDate = new Date(`${today}T${utcTimeValue}Z`);

      const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: userTimeZone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });

      return formatter.format(utcDate);
    } catch (error) {
      console.log("Conversion Error:", error);
      return utcTimeValue.split(":")[0];
    }
  };

  const filteredList = useMemo(() => {
    return data.filter((item) => {
      const matchStatus = status
        ? item?.Status?.toLowerCase() === status.toLowerCase()
        : true;

      const matchDate = selectedDate
        ? new Date(item?.ClassDate).toLocaleDateString() ===
          new Date(selectedDate).toLocaleDateString()
        : true;

      return matchStatus && matchDate;
    });
  }, [data, selectedDate, status]);

  return (
    <div className="history-page">
      <ChildrenHeader />

      {/* Hero Section */}
      <div className="history-hero">
        <div>
          <h1 className="hero-title">Class History Dashboard</h1>
          <p className="hero-subtitle">
            Track completed sessions, missed classes, assignments, and Quran
            learning progress.
          </p>
        </div>

        <div className="history-stats-card">
          <div className="stats-number">{filteredList.length}</div>

          <div className="stats-label">Sessions Found</div>
          <div className="stats-label">Average Score: {average}</div>
        </div>
      </div>

      {/* Filters */}
      <div className="filter-container">
        {/* Date Filter */}
        <div className="filter-box">
          <label className="filter-label">
            <MdCalendarMonth />
            Select Date
          </label>

          <input
            type="date"
            className="date-input"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>

        {/* Status Filter */}
        <div className="filter-box">
          <label className="filter-label">
            <MdOutlineFilterAlt />
            Session Status
          </label>

          <select
            className="status-select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            {statusList.map((item, index) => (
              <option key={index} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        {/* Reset */}
        <button
          className="reset-btn"
          onClick={() => {
            setStatus("");
            setSelectedDate("");
          }}
        >
          Reset Filters
        </button>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="loading-container">
          <div className="loader"></div>
          <p>Loading History...</p>
        </div>
      ) : (
        <>
          {/* Empty State */}
          {filteredList.length === 0 ? (
            <div className="empty-state">
              <MdOutlineHistoryEdu size={90} />

              <h2>No History Found</h2>

              <p>
                No class records available for the selected filters or dates.
              </p>
            </div>
          ) : (
            <div className="history-grid">
              {filteredList.map((item) => {
                console.log(item)
                const isCompleted = item?.Status?.toLowerCase() === "completed";

                return (
                  <div className="history-card" key={item?.ClassID}>
                    {/* Top */}
                    <div className="card-top">
                      <div className="teacher-info">
                        <img
                          src={`${Image_URL}${item?.TutorImage}`}
                          alt="Tutor"
                          className="teacher-avatar"
                        />

                        <div>
                          <h3>{item?.name}</h3>

                          <div
                            className={`status-badge ${
                              isCompleted ? "completed" : "missed"
                            }`}
                          >
                            {item?.Status}
                          </div>
                        </div>
                      </div>

                      {isCompleted && (
                        <div className="rating-box">
                          <MdStar />
                          <span>{item?.rating || "N/A"}</span>
                        </div>
                      )}
                    </div>

                    {/* Divider */}
                    <div className="divider"></div>

                    {/* Details */}
                    <div className="details-section">
                      <div className="detail-row">
                        <MdCalendarMonth />
                        <span>{item?.ClassDate?.split("T")[0]}</span>
                      </div>

                      <div className="detail-row">
                        <MdAccessTime />
                        <span>
                          {convertUtcToUserTime(item?.StartTime)}
                          {" - "}
                          {convertUtcToUserTime(item?.EndTime)}
                        </span>
                      </div>

                      {/* <div className="detail-row corrections">
                        <MdOutlineClose />
                        <span>Corrections: {item?.Corrections}</span>
                      </div> */}
                      <div className="detail-row">
                        <span>Badge: {item?.badge}</span>
                      </div>
                      <div className="detail-row">
                        <span>Score: {item?.score}</span>
                      </div>
                    </div>
                    {/* <span>Corrections: {item?.Score}</span> */}
                    {/* Assignment */}
                    {/* {isCompleted && (
                      <div className="assignment-box">
                        <h4>Class Assignment</h4>

                        <p>
                          {item?.assignment ||
                            "No specific assignment provided for this class session."}
                        </p>
                      </div>
                    )} */}
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
