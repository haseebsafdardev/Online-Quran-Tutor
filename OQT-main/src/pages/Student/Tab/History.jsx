/* eslint-disable react-hooks/exhaustive-deps */
import React, { useCallback, useEffect, useMemo, useState } from "react";
import "../../../style/Student/Tab/History.css";

import { Base_URL, Image_URL } from "../../../config";
import { useAuth } from "../../../context/Auth";

export default function History() {
  const { user } = useAuth();

  const [data, setData] = useState([]);
  const [status, setStatus] = useState("");
  const [date, setDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(false);
  const [loading, setLoading] = useState(false);
  const [averageScore, setAverageScore] = useState(false);

  const statusList = [
    { label: "All", value: "" },
    { label: "Missed", value: "missed" },
    { label: "Completed", value: "completed" },
  ];

  // ================= FETCH HISTORY =================
  const fetchHistory = useCallback(async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${Base_URL}Students/getHistoryData?userID=${user?.userID}`,
      );

      if (response.ok) {
        const result = await response.json();
        setAverageScore(result?.averageScore);
        setData(result?.data || []);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }, [user?.userID]);

  useEffect(() => {
    if (user?.userID) {
      fetchHistory();
    }
  }, [fetchHistory]);

  // ================= TIME CONVERT =================
  const convertUtcToUserTime = (utcTimeValue) => {
    if (!utcTimeValue) return "";

    try {
      const userTimeZone =
        user?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone;

      const today = new Date().toISOString().split("T")[0];

      const utcDate = new Date(`${today}T${utcTimeValue}Z`);

      return new Intl.DateTimeFormat("en-US", {
        timeZone: userTimeZone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(utcDate);
    } catch {
      return utcTimeValue;
    }
  };

  // ================= FILTER =================
  const filteredList = useMemo(() => {
    return data.filter((item) => {
      const statusMatch = status
        ? item?.Status?.toLowerCase() === status.toLowerCase()
        : true;

      const dateMatch = selectedDate
        ? new Date(item?.ClassDate).toLocaleDateString() ===
          date.toLocaleDateString()
        : true;

      return statusMatch && dateMatch;
    });
  }, [data, status, date, selectedDate]);

  return (
    <div className="historyPage">
      {/* HEADER */}
      <div className="historyHeader">
        <div>
          <h1>Monthly History</h1>
          <p>
            Showing {filteredList.length} {status || "total"} sessions
          </p>
        </div>

        <button
          className="refreshBtn"
          onClick={fetchHistory}
          disabled={loading}
        >
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>

      {/* FILTER BAR */}
      <div className="filterBar">
        {/* DATE */}
        <input
          type="date"
          value={date.toISOString().split("T")[0]}
          onChange={(e) => {
            setDate(new Date(e.target.value));
            setSelectedDate(true);
          }}
          className="dateInput"
        />

        {/* STATUS */}
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="statusSelect"
        >
          {statusList.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>

        {/* RESET */}
        <button
          className="resetBtn"
          onClick={() => {
            setStatus("");
            setDate(new Date());
            setSelectedDate(false);
          }}
        >
          Reset
        </button>
      </div>

      {/* LOADER */}
      {loading && (
        <div className="loadingOverlay">
          <div className="loaderBox">Loading History...</div>
        </div>
      )}
      <div>
        <p>
          <strong>Average:</strong> {averageScore}
        </p>
      </div>
      {/* EMPTY */}
      {!loading && filteredList.length === 0 && (
        <div className="emptyState">
          <h3>No Class Records Found</h3>
          <p>No sessions available for selected filters.</p>
        </div>
      )}

      {/* HISTORY LIST */}
      <div className="historyList">
        {filteredList.map((item) => {
          const isCompleted = item?.Status?.toLowerCase() === "completed";
          console.log(item);
          return (
            <div key={item?.ClassID} className="historyCard">
              {/* TOP */}
              <div className="cardTop">
                <div className="profileSection">
                  <img
                    src={`${Image_URL}${item?.TutorImage}`}
                    alt="Tutor"
                    className="profileImage"
                  />

                  <div>
                    <h3>{item?.TutorName}</h3>
                     <h3>{item?.subject}</h3>

                    <span
                      className={`statusBadge ${
                        isCompleted ? "completedBadge" : "missedBadge"
                      }`}
                    >
                      {item?.Status}
                    </span>
                  </div>
                </div>

                {isCompleted && (
                  <div className="ratingBox">⭐ {item?.rating || "N/A"}</div>
                )}
              </div>

              {/* DETAILS */}
              <div className="detailsGrid">
                <div className="detailItem">
                  📅 {item?.ClassDate?.split("T")[0]}
                </div>

                <div>
                  ⏰{item?.ClassDate?.split("T")[0]} •{" "}
                  {convertUtcToUserTime(item?.StartTime)} -{" "}
                  {convertUtcToUserTime(item?.EndTime)}
                </div>
              </div>
              <p>
                <strong>Day:</strong> {item?.DayName}
              </p>

              {/* CORRECTIONS
              <div className="correctionBox">
                ❌ Corrections: {item?.Corrections || 0}
             
              </div> */}
              <div>
                <p>
                  <strong>Ayat:</strong> {item?.startAyat ?? 0} -{" "}
                  {item?.endAyat ?? 0}
                </p>

                <p>
                  <strong>Badge:</strong>
                  {item?.badge}
                </p>
                <p>
                  <strong>Score:</strong>
                  {item?.score}
                </p>
              </div>

              {/* ASSIGNMENT */}
              {isCompleted && (
                <div className="assignmentBox">
                  <h4>Class Assignment</h4>

                  <p>
                    {item?.notes ||
                      "No specific assignment provided for this session."}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
