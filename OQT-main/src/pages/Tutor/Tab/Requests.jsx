/* eslint-disable no-shadow */
import React, { useCallback, useEffect, useState } from "react";
import "../../../style/Tutor/Tab/Requests.css";
import { ipconfig, Image_URL } from "../../../config";
import { useAuth } from "../../../context/Auth";

export default function Requests() {
  const { user } = useAuth();

  const [requestsList, setRequestList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Schedule Modal
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [scheduleVisible, setScheduleVisible] = useState(false);

  // ================= FETCH REQUESTS =================
  const fetchRequests = useCallback(async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${ipconfig}Tutor/getRequests?tutorID=${user?.userID}`
      );

      const result = await response.json();

      if (result?.success) {
        setRequestList(result?.data || []);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [user?.userID]);

  useEffect(() => {
    if (user?.userID) {
      fetchRequests();
    }
  }, [fetchRequests, user?.userID]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchRequests();
  };

  // ================= ACCEPT REQUEST =================
  const onAccept = async (item) => {
    try {
      setLoading(true);

      const response = await fetch(
        `${ipconfig}Enrollments/AcceptRequestAndEnrolled?requestID=${item?.RequestID}`,
        {
          method: "POST",
        }
      );

      const result = await response.json();

      if (result?.success) {
        alert("Classes Created Successfully");
      }
    } catch (error) {
      console.log(error);
    } finally {
      fetchRequests();
      setLoading(false);
    }
  };

  // ================= REJECT REQUEST =================
  const onReject = async (requestID) => {
    try {
      setLoading(true);

      const response = await fetch(
        `${ipconfig}Classes/rejectRequest?requestID=${requestID}`,
        {
          method: "POST",
        }
      );

      const result = await response.json();

      if (result?.success) {
        alert("Request Rejected Successfully");
      }
    } catch (error) {
      console.log(error);
    } finally {
      fetchRequests();
      setLoading(false);
    }
  };

  return (
    <div className="requestsContainer">

      {/* HEADER */}
      <div className="requestHeader">
        <h2>Student Requests</h2>

        <button className="refreshBtn" onClick={onRefresh}>
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* LOADER */}
      {loading && (
        <div className="loadingOverlay">
          <div className="loaderBox">Loading...</div>
        </div>
      )}

      {/* EMPTY */}
      {!loading && requestsList.length === 0 && (
        <div className="emptyContainer">
          <h3>No Requests Found</h3>
        </div>
      )}

      {/* LIST */}
      <div className="requestList">
        {requestsList.map((item) => (
          <div key={item.RequestID} className="requestCard">

            {/* TOP */}
            <div className="topRow">

              <div className="leftSection">
                <img
                  src={`${Image_URL}${item?.profileImage}`}
                  alt="student"
                  className="avatar"
                />

                <div className="studentInfo">
                  <h3>{item?.StudentName}</h3>
                  <p>Islamabad, Pakistan</p>
                </div>
              </div>

              {/* ACTIONS */}
              <div className="actionBtns">
                <button
                  className="acceptBtn"
                  onClick={() => onAccept(item)}
                >
                  Accept
                </button>

                <button
                  className="rejectBtn"
                  onClick={() => onReject(item?.RequestID)}
                >
                  Reject
                </button>
              </div>

            </div>

            {/* DIVIDER */}
            <div className="divider"></div>

            {/* SUBJECT INFO */}
            <div className="infoRow">
              <span>{item?.SubjectName}</span>
              <span>{item?.SurahName}</span>
            </div>

            {/* VIEW SCHEDULE */}
            <button
              className="scheduleBtn"
              onClick={() => {
                setSelectedSchedule(item);
                setScheduleVisible(true);
              }}
            >
              View Schedule
            </button>

          </div>
        ))}
      </div>

      {/* SCHEDULE MODAL */}
      {scheduleVisible && (
        <div className="modalOverlay">

          <div className="modalContainer">

            {/* HEADER */}
            <div className="modalTop">

              <img
                src={`${Image_URL}${selectedSchedule?.profileImage}`}
                alt="student"
                className="modalAvatar"
              />

              <h3>
                {selectedSchedule?.StudentName}'s Timetable
              </h3>

            </div>

            {/* SCHEDULE */}
            <div className="scheduleList">

              {selectedSchedule?.Schedule?.map((day, index) => (
                <div key={index} className="dayBox">

                  <h4>{day?.DayName}</h4>

                  <div className="slotList">
                    {day?.Slots?.map((slot, i) => (
                      <div key={i} className="timeBadge">
                        {slot?.startTime?.split(":")[0]} -{" "}
                        {slot?.endTime?.split(":")[0]}
                      </div>
                    ))}
                  </div>

                </div>
              ))}

            </div>

            {/* CLOSE */}
            <button
              className="closeBtn"
              onClick={() => setScheduleVisible(false)}
            >
              Close
            </button>

          </div>

        </div>
      )}

    </div>
  );
}