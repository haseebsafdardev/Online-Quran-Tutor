import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  IoChevronBack,
  IoLogOutOutline,
  IoCamera,
  IoChevronForward,
  IoPersonOutline,
  IoPeopleOutline,
} from "react-icons/io5";

import { useAuth } from "../../../context/Auth";
import { Base_URL, Image_URL } from "../../../config";

import "../../../style/Student/Stack/Profile.css";

const Row = ({
  icon,
  title,
  path,
  navigate,
  isLast,
}) => {
  return (
    <button
      className={`profile-row ${isLast ? "last-row" : ""}`}
      onClick={() => navigate(path)}
    >

      <div className="row-left">

        <div className="row-icon">
          {icon}
        </div>

        <span className="row-title">
          {title}
        </span>

      </div>

      <IoChevronForward
        size={18}
        color="#94A3B8"
      />

    </button>
  );
};

const ProfileScreen = () => {
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const [picture, setPicture] = useState(
    user?.profile
      ? `${Image_URL}${user.profile}`
      : null
  );

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  if (!user) return null;

  const logoutAction = async () => {
    await logout();
    navigate("/login");
  };

  const updatePicture = async (e) => {
    try {
      const file = e.target.files[0];

      if (!file) return;

      const preview = URL.createObjectURL(file);
      setPicture(preview);

      const formData = new FormData();

      formData.append(
        "updatedProfilePicture",
        file
      );

      const response = await fetch(
        `${Base_URL}Profile/UpdateProfilePicture?userid=${user.userID}&oldPath=${user.profile}`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (response.ok) {
        alert("Profile Updated!");
      }
    } catch (error) {
      alert("Upload Failed!");
    }
  };

  const rowList = [
    {
      id: 1,
      title: "Personal Info",
      path: "/student/personal-info",
      icon: <IoPersonOutline size={20} />,
    },
  ];

  const guardianRows = [
    {
      id: 1,
      title: "Children",
      path: "/guardian/children",
      icon: <IoPeopleOutline size={20} />,
    },
  ];

  return (
    <div className="profile-page">

      {/* Header Background */}
      <div className="profile-header-bg" />

      {/* Header */}
      <div className="profile-header">

        <button
          className="circle-btn"
          onClick={() => navigate(-1)}
        >
          <IoChevronBack size={22} />
        </button>

        <h2>My Profile</h2>

        <button
          className="circle-btn"
          onClick={logoutAction}
        >
          <IoLogOutOutline size={22} />
        </button>

      </div>

      {/* Content */}
      <div className="profile-content">

        {/* Profile Section */}
        <div className="profile-card">

          <div className="image-wrapper">

            {picture ? (
              <img
                src={picture}
                alt="Profile"
                className="profile-image"
              />
            ) : (
              <div className="profile-placeholder">
                {user?.name?.charAt(0)}
              </div>
            )}

            <label className="camera-btn">

              <IoCamera size={18} />

              <input
                type="file"
                accept="image/*"
                hidden
                onChange={updatePicture}
              />

            </label>

          </div>

          <h2 className="profile-name">
            {user?.name}
          </h2>

          <p className="profile-email">
            {user?.email || "Student Account"}
          </p>

        </div>

        {/* Settings Card */}
        <div className="menu-card">

          <h3 className="menu-title">
            Account Settings
          </h3>

          {rowList.map((item, index) => (
            <Row
              key={item.id}
              icon={item.icon}
              title={item.title}
              path={item.path}
              navigate={navigate}
              isLast={
                index === rowList.length - 1
              }
            />
          ))}

          {user?.userType === "Guardian" &&
            guardianRows.map((item, index) => (
              <Row
                key={item.id}
                icon={item.icon}
                title={item.title}
                path={item.path}
                navigate={navigate}
                isLast={
                  index === guardianRows.length - 1
                }
              />
            ))}

        </div>

      </div>

    </div>
  );
};

export default ProfileScreen;