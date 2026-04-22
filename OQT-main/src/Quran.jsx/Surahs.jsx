import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Quran/Surahs.css";

const Base_URL = "YOUR_API_URL/";

export default function Surahs() {
  const navigate = useNavigate();
  const [surahs, setSurahs] = useState([]);

  const fetchSurahs = useCallback(async () => {
    try {
      const response = await fetch(Base_URL + "Qurans/GetSurah");
      if (response.ok) {
        const result = await response.json();
        setSurahs(result);
      }
    } catch (error) {
      console.log(error);
    }
  }, []);

  useEffect(() => {
    fetchSurahs();
  }, [fetchSurahs]);

  return (
    <div className="surah-container">

      {/* HEADER */}
      <div className="surah-header">
        <button onClick={() => navigate(-1)}>←</button>
        <h2>Surahs</h2>
      </div>

      {/* LIST */}
      <div className="surah-list">
        {surahs.map((item, index) => (
          <div
            key={index}
            className="surah-card"
            onClick={() => navigate(`/surah/${item?.Id}`)}
          >

            {/* Number */}
            <div className="number-box">
              {index + 1}
            </div>

            {/* Info */}
            <div className="surah-info">
              <h4>{item?.surah_names || "Surah Name"}</h4>
              <p>{item?.surah_Urdu_Names || ""}</p>
            </div>

            {/* Arrow */}
            <div className="arrow">›</div>

          </div>
        ))}
      </div>
    </div>
  );
}