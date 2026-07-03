import React from "react";
import { useNavigate } from "react-router-dom";
import { Image_URL } from "../config";
import { useChildrens } from "../context/Childrens";


export default function ChildHeader() {
  const { child } = useChildrens();
  const navigate = useNavigate();

  return (
    <div className="headerContainer">
      {/* USER NAME */}
      <h3 className="userName">
        {child?.name || "Guest"}
      </h3>

      {/* PROFILE IMAGE */}
      <div
        className="profileWrapper"
        onClick={() => navigate("/profile")}
      >
        {child?.profile ? (
          <img
            src={`${Image_URL}${child.profile}`}
            alt="profile"
            className="avatar"
          />
        ) : (
          <div className="avatar noImage">
            <span className="noImageText">No Image</span>
          </div>
        )}
      </div>
    </div>
  );
}