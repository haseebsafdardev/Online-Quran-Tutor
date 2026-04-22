import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Quran/Juz.css";

const Base_URL = "YOUR_API_URL/";

export default function Juz() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [datalist, setData] = useState([]);

  const fetchJuz = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(Base_URL + "Qurans/GetallJuz");

      if (response.ok) {
        const res = await response.json();
        setData(res);
      } else {
        navigate(-1);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchJuz();
  }, [fetchJuz]);

  return (
    <div className="juz-container">

      {/* HEADER */}
      <div className="juz-header">
        <button className="back-btn" onClick={() => navigate(`/juz/${item.Juz_ID}`)}>
          ←
        </button>
        <h2>Juz</h2>
      </div>

      {/* LOADING */}
      {loading ? (
        <div className="loader">Loading...</div>
      ) : (
        <div className="juz-list">
          {datalist.map((item) => (
            <div key={item.Juz_ID} className="juz-card">

              {/* Juz Number */}
              <div className="juz-badge">
                {item?.Juz_ID}
              </div>

              {/* Arabic Text */}
              <div className="juz-content">
                <p className="arabic-text">
                  {item?.Arbabic_Start_Word}
                </p>
              </div>

              {/* Arrow */}
              <div className="arrow">›</div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}