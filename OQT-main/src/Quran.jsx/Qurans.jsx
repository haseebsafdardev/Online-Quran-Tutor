import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Quran/Qurans.css";

const Base_URL = "YOUR_API_URL/";

export default function Qurans() {
  const navigate = useNavigate();

  const [verses, setVerses] = useState([]);
  const [filteredVerses, setFilteredVerses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchVerses = useCallback(async () => {
    try {
      setError(null);
      const response = await fetch(`${Base_URL}/Qurans/getQuranAyats`);

      if (response.ok) {
        const data = await response.json();
        setVerses(data);
        setFilteredVerses(data);
      } else {
        setError("Failed to load verses");
      }
    } catch (err) {
      console.log(err);
      setError("Unable to connect. Check your connection.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVerses();
  }, [fetchVerses]);

  const handleSearch = (query) => {
    setSearchQuery(query);

    if (query.trim() === "") {
      setFilteredVerses(verses);
    } else {
      const filtered = verses.filter(
        (verse) =>
          verse.AyahText.includes(query) ||
          verse.ID.toString().includes(query)
      );
      setFilteredVerses(filtered);
    }
  };

  // ===== STATES =====
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading Holy Qur'an...</p>
      </div>
    );
  }

  if (error && verses.length === 0) {
    return (
      <div className="error-container">
        <h2>⚠️ Connection Error</h2>
        <p>{error}</p>
        <button onClick={fetchVerses}>Try Again</button>
      </div>
    );
  }

  return (
    <div className="quran-container">

      {/* HEADER */}
      <div className="top-header">
        <button onClick={() => navigate(-1)}>←</button>
        <h2>Quran</h2>
        <div></div>
      </div>

      {/* TITLE */}
      <div className="content-header">
        <h1>Holy Quran</h1>
        <p>
          {filteredVerses.length}{" "}
          {filteredVerses.length === 1 ? "Verse" : "Verses"}
        </p>
      </div>

      {/* SEARCH */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Search verses..."
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
        />
        {searchQuery && (
          <button onClick={() => handleSearch("")}>✖</button>
        )}
      </div>

      {/* LIST */}
      {filteredVerses.length === 0 ? (
        <div className="empty">
          <h3>🔍 No verses found</h3>
          <p>Try different keywords</p>
        </div>
      ) : (
        <div className="verse-list">
          {filteredVerses.map((item) => (
            <div key={item.ID} className="verse-card">

              <div className="card-header">
                <div className="badge">{item.ID}</div>
                <div className="line"></div>
              </div>

              <p className="ayah">{item.AyahText}</p>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}