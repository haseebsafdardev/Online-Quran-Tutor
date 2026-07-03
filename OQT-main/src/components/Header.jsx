import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/auth.jsx";
import { Image_URL } from "../Config.jsx";

export default function Header() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div style={styles.headerContainer}>
      {/* User Name */}
      <h3 style={styles.userName}>
        {user?.name || "Guest"}
      </h3>

      {/* Profile */}
      <button
        style={styles.profileButton}
        onClick={() => navigate("/profile")}
      >
        {user?.profile ? (
          <img
            src={`${Image_URL}${user.profile}`}
            alt="Profile"
            style={styles.avatar}
          />
        ) : (
          <div style={{ ...styles.avatar, ...styles.noImage }}>
            <span style={styles.noImageText}>No Image</span>
          </div>
        )}
      </button>
    </div>
  );
}

const styles = {
  headerContainer: {
    backgroundColor: "#4a6cf7",
    height: "70px",
    padding: "0 15px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },

  userName: {
    color: "white",
    fontSize: "20px",
    fontWeight: "600",
    margin: 0,
  },

  profileButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    padding: 0,
  },

  avatar: {
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    border: "3px solid #ffffff",
    backgroundColor: "#eee",
    objectFit: "cover",
  },

  noImage: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  noImageText: {
    fontSize: "10px",
    color: "#555",
  },
};