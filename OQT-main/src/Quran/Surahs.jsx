/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style/Quran/Surahs.css";

const BASE_URL = "https://localhost:44377/api/";

export default function Surahs() {
  const navigate = useNavigate();

  const [surahs, setSurahs] = useState([]);
  const [filteredSurahs, setFilteredSurahs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchSurahs = async () => {
      try {
        const res = await fetch(`${BASE_URL}qurans/GetSurah`);
        const data = await res.json();
        setSurahs(data);
        setFilteredSurahs(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSurahs();
  }, []);

  /* SEARCH FILTER */
  useEffect(() => {
    const filtered = surahs.filter((s) =>
      s.surah_names.toLowerCase().includes(search.toLowerCase()) ||
      s.surah_Urdu_Names.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredSurahs(filtered);
  }, [search, surahs]);

  return (
    <div className="surahPage">

      {/* HEADER */}
      <div className="surahHeader">
        <div>
          <h1>📖 Holy Quran</h1>
          <p>Select a Surah to begin your recitation</p>
        </div>

        <input
          type="text"
          placeholder="Search Surah..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="searchInput"
        />
      </div>

      {/* LOADING */}
      {loading && (
        <div className="loader">⏳ Loading Surahs...</div>
      )}

      {/* EMPTY */}
      {!loading && filteredSurahs.length === 0 && (
        <p className="emptyText">No Surah Found</p>
      )}

      {/* GRID */}
      <div className="surahGrid">
        {filteredSurahs.map((s) => (
          <div
            key={s.Id}
            className="surahCard"
            onClick={() => navigate(`/quran/surah/${s.Id}`)}
          >

            {/* NUMBER */}
            <div className="surahNumber">
              {s.Id}
            </div>

            {/* INFO */}
            <div className="surahInfo">
              <h3>{s.surah_names}</h3>
              <p>{s.surah_Urdu_Names}</p>
            </div>

            {/* ARROW */}
            <div className="arrow">→</div>

          </div>
        ))}
      </div>

    </div>
  );
}