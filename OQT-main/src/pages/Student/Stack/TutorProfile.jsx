import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Base_URL,Image_URL } from "../../../Config";
import { FaArrowLeft, FaBook } from "react-icons/fa";
import "../../../style/Student/Stack/TutorProfile.css";

export default function TutorProfile() {
  const { userid } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userid) {
      alert("Something went wrong!");
      navigate(-1);
      return;
    }

    fetchTutor();
  }, [userid]);

  const fetchTutor = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `${Base_URL}Students/getTutorData?userid=${userid}`
      );

      const data = await response.json();

      if (data?.success) {
        setUser(data.tutor);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loader">
        <div className="spinner" />
        <p>Loading Profile...</p>
      </div>
    );
  }

  return (
    <div className="tutor-container">

      {/* HEADER */}
      <div className="tutor-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <FaArrowLeft />
        </button>

        <h2>Tutor Profile</h2>
      </div>

      <div className="tutor-content">

        {/* PROFILE */}
        <div className="profile-card">
          {user?.profile ? (
            <img
              src={`${Image_URL}${user.profile}`}
              className="avatar"
              alt="tutor"
            />
          ) : (
            <div className="avatar no-image">No Image</div>
          )}

          <h2>{user?.name}</h2>
          <p>
            {user?.city || "-"}, {user?.country || "-"}
          </p>
        </div>

        {/* ABOUT */}
        {user?.about && (
          <div className="card">
            <h3>About Tutor</h3>
            <p>{user.about}</p>
          </div>
        )}

        {/* DETAILS */}
        <div className="card">
          <h3>Personal Details</h3>

          <div className="info-row">
            <span>Gender</span>
            <span>{user?.gender || "-"}</span>
          </div>

          <div className="info-row">
            <span>Timezone</span>
            <span>{user?.timezone || "-"}</span>
          </div>

          <div className="info-row">
            <span>Date of Birth</span>
            <span>{user?.dateOfBirth?.split("T")[0] || "-"}</span>
          </div>
        </div>

        {/* SUBJECTS */}
        {!!user?.Subjects?.length && (
          <div className="card">
            <h3>Subjects</h3>

            <div className="subject-container">
              {user.Subjects.map((item, index) => (
                <div key={index} className="subject-chip">
                  <FaBook />
                  <span>{item?.subjectName}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}