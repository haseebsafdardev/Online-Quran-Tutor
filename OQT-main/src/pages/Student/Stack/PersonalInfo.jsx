import React from "react";
import { useNavigate } from "react-router-dom";
import { IoArrowBack, IoPerson, IoLocation, IoFlag, IoCalendar, IoMaleFemale } from "react-icons/io5";

import { useAuth } from "../../../context/Auth";
import { Image_URL } from "../../../config";

// CSS
import "../../../style/Student/Stack/PersonalInfo.css";

const InfoRow = ({ icon, label, value }) => {
  return (
    <div className="info-row">

      <div className="info-icon">
        {icon}
      </div>

      <div className="info-content">
        <p className="info-label">{label}</p>
        <p className="info-value">{value || "-"}</p>
      </div>

    </div>
  );
};

const PersonalInfoStudent = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="personal-page">

      {/* Header */}
      <div className="personal-header">

        <button
          className="back-button"
          onClick={() => navigate(-1)}
        >
          <IoArrowBack size={22} />
        </button>

        <h2>Personal Info</h2>

      </div>

      {/* Main Content */}
      <div className="personal-content">

        {/* Profile Card */}
        <div className="profile-card">

          <img
            src={`${Image_URL}${user?.profile}`}
            alt="Profile"
            className="profile-image"
          />

          <h2 className="user-name">
            {user?.name}
          </h2>

          <p className="user-location">
            {user?.city}, {user?.country}
          </p>

        </div>

        {/* Info Card */}
        <div className="info-card">

          <InfoRow
            icon={<IoPerson size={20} />}
            label="Full Name"
            value={user?.name}
          />

          <InfoRow
            icon={<IoLocation size={20} />}
            label="City"
            value={user?.city}
          />

          <InfoRow
            icon={<IoFlag size={20} />}
            label="Country"
            value={user?.country}
          />

          <InfoRow
            icon={<IoCalendar size={20} />}
            label="Date of Birth"
            value={user?.dateOfBirth?.split("T")[0]}
          />

          <InfoRow
            icon={<IoMaleFemale size={20} />}
            label="Gender"
            value={user?.gender}
          />

        </div>

      </div>

    </div>
  );
};

export default PersonalInfoStudent;