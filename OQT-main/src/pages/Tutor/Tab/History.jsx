/* eslint-disable react-hooks/exhaustive-deps */
import React, { useCallback, useEffect, useMemo, useState } from "react";
import "../../../style/Tutor/Tab/History.css";

import { ipconfig, Image_URL } from "../../../config";
import { useAuth } from "../../../context/Auth";

import {
  MdHistory,
  MdCalendarMonth,
  MdFilterList,
  MdRefresh,
  MdStar,
} from "react-icons/md";

export default function History() {
  const { user } = useAuth();

  const [data, setData] = useState([]);
  const [status, setStatus] = useState("");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);

  const statusList = [
    { label: "All", value: "" },
    { label: "Missed", value: "missed" },
    { label: "Completed", value: "completed" },
  ];

  // ================= FETCH HISTORY =================
  const FetchHistory = useCallback(async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${ipconfig}Tutor/getHistoryData?userID=${user?.userID}`,
      );

      if (response.ok) {
        const result = await response.json();
        console.log(result);
        setData(result?.data || []);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, [user?.userID]);

  useEffect(() => {
    FetchHistory();
  }, [FetchHistory]);

  // ================= REFRESH =================
  const onRefresh = () => {
    setStatus("");
    setDate("");
    FetchHistory();
  };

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
      console.log("Conversion Error:", error);
      return utcTimeValue;
    }
  };

  // ================= FILTER =================
  const filteredList = useMemo(() => {
    return data.filter((item) => {
      const matchStatus = status
        ? item?.Status?.toLowerCase() === status.toLowerCase()
        : true;

      const matchDate = date ? item?.ClassDate?.split("T")[0] === date : true;

      return matchStatus && matchDate;
    });
  }, [data, status, date]);

  return (
    <div className="tutor-history-page">
      {/* HEADER */}
      <div className="history-header">
        <div>
          <h1>Monthly Classes</h1>
          <p>
            {status
              ? `${status.charAt(0).toUpperCase() + status.slice(1)} Classes`
              : "Total Classes"}{" "}
            : {filteredList.length}
          </p>
        </div>

        <button className="refresh-btn" onClick={onRefresh}>
          <MdRefresh />
          Refresh
        </button>
      </div>

      {/* FILTERS */}
      <div className="filters-row">
        {/* DATE */}
        <div className="filter-box">
          <MdCalendarMonth className="filter-icon" />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        {/* STATUS */}
        <div className="filter-box">
          <MdFilterList className="filter-icon" />

          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            {statusList.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* LOADER */}
      {loading && (
        <div className="loader-overlay">
          <div className="loader-box">Loading History...</div>
        </div>
      )}

      {/* LIST */}
      <div className="history-list">
        {filteredList.length === 0 && !loading ? (
          <div className="empty-state">
            <MdHistory size={65} />
            <h3>No matching records found</h3>
          </div>
        ) : (
          filteredList.map((item) => (
            <div key={item?.ClassID} className="history-card">
              {/* TOP */}
              <div className="card-top">
                <div className="student-info">
                  <img
                    src={`${Image_URL}${item?.StudentImage || ""}`}
                    alt="student"
                    className="student-avatar"
                  />

                  <div>
                    <h3>{item?.StudentName || "Unknown"}</h3>

                    <p>
                      {item?.ClassDate?.split("T")[0]} •{" "}
                      {convertUtcToUserTime(item?.StartTime)} -{" "}
                      {convertUtcToUserTime(item?.EndTime)}
                    </p>
                  </div>
                </div>

                <span
                  className={`status-badge ${
                    item?.Status?.toLowerCase() || "default"
                  }`}
                >
                  {item?.Status?.toUpperCase()}
                </span>
              </div>

              {/* DETAILS */}
              <div className="card-body">
                <p>
                  <strong>Badge:</strong>{item?.badge}
                </p>
                <p>
                  <strong>Score:</strong>{item?.score}
                </p>
                <p>
                  <strong>Subject:</strong> {item?.Subject}
                </p>

                <p>
                  <strong>Day:</strong> {item?.DayName}
                </p>

                <p>
                  <strong>Ayat:</strong> {item?.startAyat ?? 0} -{" "}
                  {item?.endAyat ?? 0}
                </p>

                {item?.Status === "completed" && (
                  <>
                    <div className="rating-row">
                      <MdStar className="star-icon" />
                      <span>{item?.Rating ?? 0} Rating</span>
                    </div>

                    <div className="notes-box">
                      {item?.notes || "No notes available"}
                    </div>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
