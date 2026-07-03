/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../style/Quran/SurahReader.css";

const BASE_URL = "https://localhost:44377/api/";

export default function SurahReader() {
  const { id } = useParams();

  const [ayahs, setAyahs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeAyah, setActiveAyah] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    const fetchAyahs = async () => {
      try {
        const res = await fetch(
          `${BASE_URL}qurans/getQuranAyatsFromSurahID?surahsID=${id}`
        );
        const data = await res.json();
        setAyahs(data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAyahs();
  }, [id]);

  const copyAyah = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="readerPage">

      {/* HEADER */}
      <div className="readerHeader">
        <h2>📖 Surah Reader</h2>
      </div>

      {/* LOADING */}
      {loading && <div className="loader">Loading...</div>}

      {/* READING AREA */}
      <div className="readerContent">

        {ayahs.map((a, index) => (
          <div
            key={a.ID}
            className={`ayahLine ${
              activeAyah === index ? "active" : ""
            }`}
            onClick={() => setActiveAyah(index)}
          >
            <span className="ayahNumber">{index + 1}</span>

            <p className="ayahText">
              {a.AyahText}
            </p>

            <button
              className="copyBtn"
              onClick={(e) => {
                e.stopPropagation();
                copyAyah(a.AyahText);
              }}
            >
              ⧉
            </button>
          </div>
        ))}

      </div>

    </div>
  );
}