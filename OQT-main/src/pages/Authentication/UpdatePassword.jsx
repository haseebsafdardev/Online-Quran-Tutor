import React, { useState } from "react";
import "../../style/Authentication/updatePassword.css";
import { Base_URL } from "../../Config";
import { useLocation, useNavigate } from "react-router-dom";

export default function UpdatePassword() {
  const navigate = useNavigate();
  const location = useLocation();

  // expecting userid passed from navigation state
  const userid = location.state?.userid;

  const [password, setPassword] = useState("12345678");
  const [confirmPassword, setConfirmPassword] = useState("12345678");
  const [loading, setLoading] = useState(false);

  const updatePassword = async () => {
    if (!password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${Base_URL}auth/update-password?userid=${userid}&password=${password}`,
        { method: "POST" }
      );

      const data = await response.json();

      if (!response.ok) {
        alert("Failed to update password");
        return;
      }

      alert("Password updated successfully");

      navigate("/login");
    } catch (error) {
      console.log("Update password error:", error);
      alert("Something went wrong. Try again.");
    } finally {
      setPassword("");
      setConfirmPassword("");
      setLoading(false);
    }
  };

  return (
    <div className="update-password-container">
      <div className="header">
        <button onClick={() => navigate("/login")}>
          ←
        </button>
        <h2>Update Password</h2>
      </div>

      <div className="form-box">
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) =>
            setConfirmPassword(e.target.value)
          }
        />

        <button
          onClick={updatePassword}
          disabled={loading}
        >
          {loading ? "Updating..." : "Update Password"}
        </button>
      </div>

      {loading && (
        <div className="loader-overlay">
          <div className="spinner"></div>
        </div>
      )}
    </div>
  );
}