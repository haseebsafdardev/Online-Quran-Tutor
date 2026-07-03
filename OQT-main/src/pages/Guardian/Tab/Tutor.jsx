/* eslint-disable react/no-unstable-nested-components */
import React, { useCallback, useEffect, useState } from "react";
import "../../../style/Guardian/Tab/Tutor.css";
import {IoStar,IoClose,IoBookOutline} from "react-icons/io5";

import { Base_URL, Image_URL } from "../../../Config";
import { useChildrens } from "../../../context/Childrens";
import ChildrenHeader from "../../../components/ChildrenHeader";

export default function Tutor() {
  const { selectedChildID, child } = useChildrens();

  const [loading, setLoading] = useState(false);
  const [hireCheck, sethireCheck] = useState(false);
  const [dataList, setDataList] = useState([]);
  const [surahlist, setSurahlist] = useState([]);
  const [selectedSurah, setSelectedSurah] = useState(null);
  const [tutorID, setTutorID] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, [selectedChildID]);

  useEffect(() => {
    fetchSurah();
  }, []);

  const fetchSurah = async () => {
    try {
      const response = await fetch(`${Base_URL}Qurans/GetSurah`);
      const data = await response.json();
      setSurahlist(data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${Base_URL}Students/getAvailableTutorByStudentID?studentID=${selectedChildID}`
      );

      const data = await response.json();

      setDataList(data);
    } catch (error) {
      console.log("Fetch error:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [selectedChildID]);

  const HireButton = (item) => {
    setTutorID(item?.userID);
    sethireCheck(true);
  };

  const SentRequest = async () => {
    if (!selectedSurah) return;

    const SurahID = selectedSurah?.Id;

    try {
      const response = await fetch(
        `${Base_URL}Requests/requestToTutor`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            tutorId: tutorID,
            surahID: SurahID,
            studentId: selectedChildID,
            email: child?.email,
          }),
        }
      );

      const result = await response.json();

      if (!result?.success) {
        alert("Request Already Sent To This Tutor");
        return;
      }

      alert("Request Sent Successfully");
    } catch (error) {
      console.log(error);
    } finally {
      sethireCheck(false);
      setSelectedSurah(null);
    }
  };

  return (
    <div className="tutor-page">

      {/* Islamic Background */}
      <div className="islamic-bg"></div>

      <ChildrenHeader />

      {/* Header */}
      <div className="page-header">
        <div>
          <h1>Available Quran Tutors</h1>
          <p>
            Find professional Quran tutors for your child
          </p>
        </div>

        <button
          className="refresh-btn"
          onClick={onRefresh}
        >
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="loader-container">
          <div className="loader"></div>
          <p>Loading Tutors...</p>
        </div>
      ) : (
        <div className="tutor-grid">
          {dataList?.length > 0 ? (
            dataList.map((item) => (
              <div className="tutor-card" key={item?.userID}>

                {/* Top */}
                <div className="top-row">

                  <div className="left-section">
                    <img
                      src={`${Image_URL}${item?.profile}`}
                      alt="Tutor"
                      className="avatar"
                    />

                    <div className="info-section">
                      <h2>{item?.name}</h2>

                      <p className="location">
                        {item?.city}, {item?.country}
                      </p>

                      <div className="rating-row">
                        <IoStar className="star-icon" />
                        <span>
                          {item?.rating?.toFixed(1)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    className="hire-btn"
                    onClick={() => HireButton(item)}
                  >
                    Hire Tutor
                  </button>
                </div>

                {/* Subjects */}
                {!!item?.subjects?.length && (
                  <div className="subject-container">
                    {item.subjects.map((sub) => (
                      <div
                        key={sub.subjectID}
                        className="subject-chip"
                      >
                        <IoBookOutline />
                        <span>{sub.subjectName}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="empty-container">
              <h2>No Tutors Available</h2>
              <p>
                Please check again later.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Modal */}
      {hireCheck && (
        <div className="modal-overlay">

          <div className="modal-box">

            <div className="modal-header">
              <div>
                <h2>Select Surah</h2>
                <p>
                  Choose lesson to start with tutor
                </p>
              </div>

              <button
                className="close-btn"
                onClick={() => {
                  sethireCheck(false);
                  setSelectedSurah(null);
                }}
              >
                <IoClose />
              </button>
            </div>

            {/* Surah List */}
            <div className="surah-list">

              {surahlist.map((item) => {
                const isSelected =
                  selectedSurah?.Id === item?.Id;

                return (
                  <div
                    key={item?.Id}
                    className={`surah-item ${
                      isSelected ? "selected" : ""
                    }`}
                    onClick={() => setSelectedSurah(item)}
                  >
                    <div className="surah-number">
                      {item?.Id}
                    </div>

                    <div className="surah-info">
                      <h3>{item?.surah_names}</h3>
                      <p>{item?.surah_Urdu_Names}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="modal-footer">
              <button
                disabled={!selectedSurah}
                className={`send-btn ${
                  !selectedSurah ? "disabled-btn" : ""
                }`}
                onClick={SentRequest}
              >
                Send Request
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}