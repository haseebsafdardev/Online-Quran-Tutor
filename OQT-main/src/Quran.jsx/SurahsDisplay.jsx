import React, { useEffect, useState, useCallback } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import "../../styles/Quran/SurahsDisplay.css";

const Base_URL = "YOUR_API_URL/";

export default function SurahDisplay() {
  const navigate = useNavigate();
  const { id } = useParams(); // /surah/:id
  const location = useLocation();

  const surahName = location.state?.surahName || "Surah";

  const [dataList, setDataList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSurah = useCallback(async () => {
    try {
      setError(null);
      const response = await fetch(
        `${Base_URL}Qurans/getQuranAyatsFromSurahID?surahsID=${id}`
      );

      if (response.ok) {
        const result = await response.json();
        setDataList(result);
      } else {
        setError("Failed to load verses.");
      }
    } catch (err) {
      console.log(err);
      setError("Unable to connect. Check your internet.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchSurah();
  }, [fetchSurah]);

  // ===== STATES =====
  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading verses...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <h2>⚠️ Connection Error</h2>
        <p>{error}</p>
        <button onClick={fetchSurah}>Try Again</button>
      </div>
    );
  }

  return (
    <div className="surah-display">

      {/* TOP HEADER */}
      <div className="top-header">
        <button onClick={() => navigate(-1)}>←</button>
        <h3>Quran</h3>
        <div></div>
      </div>

      {/* SURAH HEADER */}
      <div className="surah-header">
        <h1>{surahName}</h1>
        <p>
          {dataList.length}{" "}
          {dataList.length === 1 ? "Verse" : "Verses"}
        </p>
        <div className="divider"></div>
      </div>

      {/* LIST */}
      {dataList.length === 0 ? (
        <div className="empty">
          <h3>📖 No verses found</h3>
          <p>Unable to load this Surah</p>
        </div>
      ) : (
        <div className="ayah-list">
          {dataList.map((item, index) => (
            <div key={item.ID} className="ayah-card">

              <div className="ayah-content">
                <div className="ayah-number">
                  {index + 1}
                </div>

                <p className="ayah-text">
                  {item.AyahText}
                </p>
              </div>

              <div className="divider-line"></div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}