/* eslint-disable react-hooks/exhaustive-deps */
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../../style/Student/Tab/StudentHomeDashboard.css";
import { Base_URL, Image_URL } from "../../../config";
import { useChildrens } from "../../../context/Childrens";
import {
  IoCalendarOutline,
  IoTimeOutline,
  IoVideocamOutline,
  IoReaderOutline,
  IoLibraryOutline,
} from "react-icons/io5";
import { useAuth } from "../../../context/auth";
const Header = ({ headerdata }) => {
  const navigate = useNavigate();
  const { child } = useChildrens();
  const {user}= useAuth();
  
  return (
    <div className="studentHeaderContainer">
      {/* PROFILE */}
      <div className="studentProfileSection">
        <img
          src={`${Image_URL}${child?.profile}`}
          alt="profile"
          className="studentProfileImage"
          onClick={() => navigate("//staprofile")}
        />

        <div className="studentProfileInfo">
          <p className="studentGreeting">Assalam-u-Alaikum</p>

          <h2 className="studentName">{child?.name || "Guest"}</h2>

          <p className="studentLocation">
            {user?.city || "City"}, {user?.country || "Country"}
          </p>
        </div>
      </div>

      {/* PROGRESS */}
      <div className="progressContainer">
        <div className="progressHeader">
          <h3>{headerdata?.surah_Urdu_Names}</h3>
          <span>{headerdata?.ayatProgress || 0}%</span>
        </div>

        <div className="progressBarBackground">
          <div
            className="progressBarFill"
            style={{
              width: `${headerdata?.ayatProgress || 0}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default function HomeScreen() {
  const navigate = useNavigate();
  const { selectedChildID } = useChildrens();
  const {user}= useAuth();

  const [refreshing, setRefreshing] = useState(false);
  const [data, setHeaderData] = useState(null);

  // ================= FETCH DATA =================
  const FetchData = useCallback(async () => {
    try {
      const response = await fetch(
        `${Base_URL}StudentDashboard/GetDataOfStudent?studentId=${selectedChildID}`,
      );

      if (response.ok) {
        const result = await response.json();

        if (result?.success) {
          setHeaderData(result?.data);
        }
      }
    } catch (error) {
      console.log(error);
    } finally {
      setRefreshing(false);
    }
  }, [selectedChildID]);

  useEffect(() => {
    if (!selectedChildID) {
      navigate("/login");
      return;
    }

    FetchData();
  }, [selectedChildID, FetchData]);

  // ================= REFRESH =================
  const onRefresh = () => {
    setRefreshing(true);
    FetchData();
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
      console.log(error);
      return utcTimeValue;
    }
  };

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

  const upcoming = data?.upcomingClass?.[0];

  return (
    <div className="studentHomePage">
      <Header headerdata={data?.surahAyat || null} />

      {/* REFRESH */}
      <div className="refreshSection">
        <button onClick={onRefresh} className="refreshBtn">
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* UPCOMING CLASS */}
      {upcoming && (
        <div className="upcomingCard">
          {/* HEADER */}
          <div className="cardHeader">
            <h3>Upcoming Class</h3>

            <div
              className={`badge ${
                upcoming?.status === "pending" ? "pendingBadge" : "defaultBadge"
              }`}
            >
              {upcoming?.status?.toUpperCase()}
            </div>
          </div>

          {/* STUDENT INFO */}
          <div className="studentRow">
            <img
              src={Image_URL + (upcoming?.studentProfile || "")}
              alt="student"
              className="avatar"
            />

            <div>
              <h4>{upcoming?.studentName}</h4>
              <p>{upcoming?.subject}</p>
            </div>
          </div>

          {/* SURAH */}
          <h2 className="surahText">{upcoming?.surahName}</h2>

          {/* DATE */}
          <div className="infoRow">
            <IoCalendarOutline />
            <span>{upcoming?.scheduledDate}</span>
          </div>

          {/* TIME */}
          <div className="infoRow">
            <IoTimeOutline />
            <span>
              {convertUtcToUserTime(upcoming?.startTime)} -{" "}
              {convertUtcToUserTime(upcoming?.endTime)}
            </span>
          </div>

          {/* BUTTON */}
          {/* <button
            // disabled={checkDateAndTime({ i: upcoming })}
            onClick={() => navigate(`/class/${upcoming?.classId}`)}
            className={
              checkDateAndTime({ i: upcoming }) ? "joinBtnDisabled" : "joinBtn"
            }
          > */}
            {/* <IoVideocamOutline />

            {checkDateAndTime({ i: upcoming }) ? "Scheduled" : "Join"}
          </button> */}
        </div>
      )}

      {/* QURAN */}
      <div className="quranSectionTitle">
        <h2>Al-Quran</h2>
      </div>

      
            <div className="quranCardContainer">
              {/* SURAH */}
              <div
                className="quranCard"
                onClick={() => navigate("/quran/surahs")}
              >
                <div className="iconContainer">
                  <IoReaderOutline />
                </div>
      
                <h3>Surah</h3>
              </div>
      
              {/* JUZ */}
              <div
                className="quranCard"
                onClick={() => navigate("/quran/juz")}
              >
                <div className="iconContainer">
                  <IoLibraryOutline />
                </div>
      
                <h3>Juzz</h3>
              </div>
              </div>
    </div>
  );
}
