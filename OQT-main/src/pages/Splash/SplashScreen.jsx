import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/Auth";

// CSS
import "../../style/Splash/Splash.css";

// Components
import Loader from "../../components/Loader";

const SplashScreen = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user === undefined) return;

    if (user) {
      const userType = user?.userType;

      if (userType === "Student" || userType === "Child") {
        navigate("/student-dashboard", { replace: true });
        return;
      }

      navigate(`/${userType.toLowerCase()}-dashboard`, {
        replace: true,
      });
    }
  }, [user, navigate]);

  const onNavigation = (path) => {
    setLoading(true);

    setTimeout(() => {
      navigate(path, { replace: true });
      setLoading(false);
    }, 800);
  };

  return (
    <div className="splash-container">

      {/* Loader */}
      {loading && (
        <div className="loader-overlay">
          <Loader message="Loading..." />
        </div>
      )}

      {/* Logo Section */}
      <div className="logo-container">
        <img
          src="/images/splash.png"
          alt="Logo"
          className="splash-logo"
        />

        <h1 className="main-title">
          Online Quran Tutor
        </h1>

        <p className="subtitle">
          Learn Quran with professional tutors worldwide
        </p>
      </div>

      {/* Action Buttons */}
      <div className="actions-container">

        <button
          className="primary-button"
          onClick={() => onNavigation("/signup-student")}
        >
          Sign Up as Student
        </button>

        <button
          className="primary-button"
          onClick={() => onNavigation("/signup-tutor")}
        >
          Sign Up as Tutor
        </button>

        <button
          className="secondary-button"
          onClick={() => onNavigation("/login")}
        >
          Already have an account? Login
        </button>

      </div>

    </div>
  );
};

export default SplashScreen;