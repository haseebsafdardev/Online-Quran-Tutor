import React, { useCallback, useEffect, useState } from "react";
import Header from "../../../components/Header";
import { Base_URL, Image_URL } from "../../../Config";
import "../../../style/Student/Tab/Tutors.css";
import { useAuth } from "../../../context/auth";

export default function Tutor() {
  const { user } = useAuth();

  const [loading, setLoading] = useState(false);
  const [hireCheck, setHireCheck] = useState(false);

  const [dataList, setDataList] = useState([]);
  const [surahlist, setSurahlist] = useState([]);

  const [selectedSurah, setSelectedSurah] = useState(null);
  const [tutorID, setTutorID] = useState(null);

  const [refreshing, setRefreshing] = useState(false);

  // ================= FETCH TUTORS =================
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);

      const res = await fetch(
        `${Base_URL}Students/getAvailableTutorByStudentID?studentID=${user?.userID}`
      );

      const data = await res.json();
      setDataList(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [user?.userID]);

  // ================= FETCH SURAH =================
  const fetchSurah = async () => {
    try {
      const res = await fetch(`${Base_URL}Qurans/GetSurah`);
      const data = await res.json();
      setSurahlist(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
    fetchSurah();
  }, [fetchData]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  // ================= HIRE CLICK =================
  const HireButton = (item) => {
    setTutorID(item?.userID);
    setHireCheck(true);
  };

  // ================= SEND REQUEST =================
  const sendRequest = async () => {
    if (!selectedSurah) return;

    try {
      const res = await fetch(`${Base_URL}Requests/requestToTutor`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tutorId: tutorID,
          surahID: selectedSurah?.Id,
          studentId: user?.userID,
          email: user?.email,
        }),
      });

      const result = await res.json();

      alert(
        result?.success
          ? "Request Sent Successfully"
          : "Request Already Sent"
      );

      setHireCheck(false);
      setSelectedSurah(null);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="tutor-page">

      {/* ================= HEADER ================= */}
      <div className="title-bar">
        <h2>Available Tutors</h2>
        <button onClick={onRefresh}>
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* ================= LIST ================= */}
      {loading ? (
        <p className="loading">Loading Tutors...</p>
      ) : (
        <div className="list-container">

          {dataList.length === 0 ? (
            <p className="loading">No tutors available</p>
          ) : (
            dataList.map((item) => (
              <div className="card" key={item.userID}>

                {/* TOP ROW */}
                <div className="top-row">

                  <div className="left">
                    <img
                      src={`${Image_URL}${item.profile}`}
                      alt="profile"
                      className="avatar"
                    />

                    <div>
                      <h3>{item?.name}</h3>
                      <p>
                        {item?.city}, {item?.country}
                      </p>
                      <p>⭐ {item?.rating?.toFixed(1)}</p>
                    </div>
                  </div>

                  <button
                    className="hire-btn"
                    onClick={() => HireButton(item)}
                  >
                    Hire
                  </button>

                </div>

                {/* SUBJECTS */}
                <div className="subjects">
                  {item?.subjects?.map((sub) => (
                    <span key={sub.subjectID} className="chip">
                      {sub.subjectName}
                    </span>
                  ))}
                </div>

              </div>
            ))
          )}
        </div>
      )}

      {/* ================= MODAL ================= */}
      {hireCheck && (
        <div className="modal-overlay">
          <div className="modal">

            <h3>Select Surah</h3>

            <div className="surah-list">
              {surahlist.map((s) => (
                <div
                  key={s.Id}
                  className={`surah-item ${
                    selectedSurah?.Id === s.Id ? "active" : ""
                  }`}
                  onClick={() => setSelectedSurah(s)}
                >
                  <span>{s.Id}</span>
                  <span>{s.surah_names}</span>
                  <span>{s.surah_Urdu_Names}</span>
                </div>
              ))}
            </div>

            <button
              className="send-btn"
              disabled={!selectedSurah}
              onClick={sendRequest}
            >
              Send Request
            </button>

            <button
              className="close-btn"
              onClick={() => setHireCheck(false)}
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}