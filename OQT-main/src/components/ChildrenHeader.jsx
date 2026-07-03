/* eslint-disable jsx-a11y/img-redundant-alt */
import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/Auth";
import { useChildrens } from "../context/Childrens";
import { Image_URL } from "../Config.jsx";


export default function ChildrenHeader() {
  const navigate = useNavigate();

  const { user } = useAuth();

  const {
    childrenList,
    setChildData,
    selectedChildID,
    setSelectedChildID,
  } = useChildrens();

  const selectedChild = childrenList?.find(
    (c) => c.childrenID === selectedChildID
  );

  const handleChange = (e) => {
    const childID = e.target.value;

    const selected = childrenList.find(
      (item) => String(item.childrenID) === String(childID)
    );

    if (selected) {
      setSelectedChildID(selected.childrenID);
      setChildData(selected);
    }
  };

  return (
    <div
      style={{
        padding: "0 15px",
        height: "70px",
        // backgroundColor: Colors.header,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* LEFT SIDE */}
      <div
        style={{
          width: "260px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        {/* Selected Child Image */}
        {selectedChild && (
          <img
            src={`${Image_URL}${selectedChild.profile}`}
            alt="Child Image"
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "50%",
              objectFit: "cover",
              // border: `2px solid ${Colors.secondary}`,
            }}
          />
        )}

        {/* Dropdown */}
        <select
          value={selectedChildID || ""}
          onChange={handleChange}
          style={{
            flex: 1,
            height: "45px",
            borderRadius: "12px",
            border: "none",
            outline: "none",
            padding: "0 12px",
            fontSize: "14px",
            backgroundColor: "#fff",
            cursor: "pointer",
          }}
        >
          <option value="">Select Child</option>

          {childrenList?.map((item) => (
            <option key={item.childrenID} value={item.childrenID}>
              {item.name}
            </option>
          ))}
        </select>
      </div>

      {/* PROFILE IMAGE */}
      <button
        onClick={() => navigate("/profile")}
        style={{
          width: "50px",
          height: "50px",
          borderRadius: "50%",
          overflow: "hidden",
          border: "none",
          cursor: "pointer",
          // backgroundColor: Colors.border,
          padding: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {user?.profile ? (
          <img
            src={`${Image_URL}${user.profile}`}
            alt="Profile Image"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              // border: `3px solid ${Colors.secondary}`,
              borderRadius: "50%",
            }}
          />
        ) : (
          <span
            style={{
              fontSize: "12px",
              color: "#555",
            }}
          >
            No Image
          </span>
        )}
      </button>
    </div>
  );
}