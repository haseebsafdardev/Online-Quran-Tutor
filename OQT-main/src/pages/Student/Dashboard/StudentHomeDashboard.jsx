import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/Auth";
import "../../../style/Student/StudentHomeDashboard.css";

const Image_URL = "YOUR_IMAGE_URL";
const Base_URL = "YOUR_API_URL/";

const Header = ({ headerdata }) => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="header">
      <div className="profile-section">
        <img
          src={`${Image_URL}${user?.profile}`}
          alt="profile"
          className="profile-img"
          onClick={() => navigate("/profile")}
        />

        <div>
          <p>Assalam-u-Alaikum</p>
          <h3>{user?.name || "Guest"}</h3>
          <p>
            {user?.city || "City"}, {user?.country || "Country"}
          </p>
        </div>
      </div>

      <div className="progress-box">
        <div className="progress-header">
          <div>
            <h4>{headerdata?.upcomingClasses?.data?.surah_Urdu_Names}</h4>
            <p>
              {headerdata?.surahAyat?.completedAyats} out of{" "}
              {headerdata?.surahAyat?.totalAyats} Ayats
            </p>
          </div>

          <h3>
            {headerdata?.classStatistics?.progressPercentage || 0}%
          </h3>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${
                headerdata?.classStatistics?.progressPercentage || 0
              }%`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default function StudentHomeDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  const FetchData = useCallback(async () => {
    try {
      const res = await fetch(
        `${Base_URL}StudentDashboard/GetDataOfStudent?studentId=${user?.userID}`
      );
      const result = await res.json();
      if (result?.success) {
        setData(result.data);
      }
    } catch (err) {
      console.log(err);
    }
  }, [user?.userID]);

  useEffect(() => {
    if (!user) navigate("/login");
    FetchData();
  }, [user, FetchData, navigate]);

  const convertUtcToUserTime = (utcTimeValue) => {
    if (!utcTimeValue) return "";
    const userTimeZone = user?.timezone;

    const today = new Date().toISOString().split("T")[0];
    const utcDate = new Date(`${today}T${utcTimeValue}Z`);

    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: userTimeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    return formatter.format(utcDate);
  };

  return (
    <div className="dashboard">

      <Header headerdata={data} />

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-box">
          <p>{data?.classStatistics?.totalClasses || 0}</p>
          <span>Total</span>
        </div>

        <div className="stat-box">
          <p>{data?.classStatistics?.completedClasses || 0}</p>
          <span>Completed</span>
        </div>

        <div className="stat-box">
          <p>{data?.classStatistics?.pendingClasses || 0}</p>
          <span>Pending</span>
        </div>

        <div className="stat-box">
          <p>{data?.classStatistics?.cancelledClasses || 0}</p>
          <span>Cancelled</span>
        </div>
      </div>

      {/* Upcoming Class */}
      {data?.upcomingClasses?.classs && (
        <div className="card">
          <div className="card-header">
            <h3>Upcoming Class</h3>
            <span>{data?.upcomingClasses?.classs?.status}</span>
          </div>

          <div className="card-body">
            <img
              src={`${Image_URL}${data?.upcomingClasses?.classs?.instructorProfile}`}
              alt="instructor"
              className="instructor-img"
            />

            <div>
              <h4>{data?.upcomingClasses?.classs?.instructorName}</h4>
              <p>{data?.upcomingClasses?.data?.lessonName}</p>

              <p>
                {convertUtcToUserTime(
                  data?.upcomingClasses?.data?.startTime
                )}{" "}
                -{" "}
                {convertUtcToUserTime(
                  data?.upcomingClasses?.data?.endTime
                )}
              </p>

              <p>
                {data?.upcomingClasses?.data?.surah_Urdu_Names}
              </p>

              <p>
                {data?.upcomingClasses?.classs?.scheduledDate}
              </p>
            </div>
          </div>

          <button
            onClick={() =>
              navigate(`/class/${data?.upcomingClasses?.classs?.classId}`)
            }
          >
            Join Class
          </button>
        </div>
      )}

      {/* Navigation Cards */}
      <div className="nav-cards">
        <div onClick={() => navigate("/surahs")} className="nav-card">
          Surahs
        </div>

        <div onClick={() => navigate("/qurans")} className="nav-card">
          Quran
        </div>
      </div>

    </div>
  );
}