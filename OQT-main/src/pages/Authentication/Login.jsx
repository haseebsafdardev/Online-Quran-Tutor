/* eslint-disable no-unused-vars */

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../style/Authentication/Login.css";

import logo from "../../assets/logo.png";

import { Base_URL } from "../../Config";
import { useAuth } from "../../context/auth";
import Loader from "../../components/Loader";

export default function LoginScreen() {
  const navigate = useNavigate();

  const { login, loginUserwithoutremember } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setloading] = useState(false);
  const [rememberme, setRememberme] = useState(false);

  const onlogin = async () => {
    if (!email || !password) {
      alert("Please fill all the fields!");
      return;
    }

    try {
      setloading(true);

      const response = await fetch(
        `${Base_URL}auth/login?email=${email}&password=${password}`,
        {
          method: "POST",
        },
      );

      console.log(response);

      const json = await response.json();

      if (!response.ok || json?.statusCode === 401) {
        alert(json.message || "Invalid Email or Password!");
        return;
      }

      const userdata = json?.user;

      if (!userdata) {
        alert("Login failed!");
        return;
      }

      alert("Login successful.");

      // Remember Me Logic
      if (rememberme) {
        await login(userdata);
      } else {
        loginUserwithoutremember(userdata);
      }

      // Navigate Dashboard
      const route =
        userdata.userType === "Child" || userdata.userType === "Student"
          ? "/Student-Dashboard"
          : `/${userdata.userType}-Dashboard`;
      navigate(route, { replace: true });
    } catch (error) {
      console.log("Login error:", error);
      alert("Server Error!");
    } finally {
      setloading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Loader */}
      {loading && (
        <div className="loader-overlay">
          <Loader message="Loading..." />
        </div>
      )}

      <div className="login-card">
        {/* Logo */}
        <div className="logo-container">
          <img src={logo} alt="logo" className="logo" />
        </div>

        {/* Form */}
        <div className="form-container">
          {/* Email */}
          <input
            type="email"
            className="input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password */}
          <input
            type="password"
            className="input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Remember Me */}
          <div className="remember-container">
            <input
              type="checkbox"
              checked={rememberme}
              onChange={() => setRememberme(!rememberme)}
            />

            <span>Remember Me</span>
          </div>

          {/* Login Button */}
          <button onClick={onlogin} className="login-button">
            Login
          </button>

          {/* Forgot Password */}
          <button
            className="link-btn"
            onClick={() => navigate("/ValidateEmail")}
          >
            Forgot your Password?
          </button>

          {/* Signup Text */}
          <p className="info-text">Don't have an account?</p>

          <div className="divider"></div>

          <h2 className="signup-text">Sign Up</h2>

          {/* Role Buttons */}
          <div className="role-container">
            <button
              className="role-button"
              onClick={() => navigate("/signup-student")}
            >
              Student
            </button>

            <button
              className="role-button"
              onClick={() => navigate("/signup-tutor")}
            >
              Tutor
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
