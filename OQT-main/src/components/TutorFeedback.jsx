import React, { useState } from "react";
import { MdClose } from "react-icons/md";
import "../../src/style/Components/TutorFeedBack.css";
import { LeafyGreen } from "lucide-react";

export default function TutorFeedBack({
  visible,
  onClose,
  onSubmit,
  lessonData,
}) {
  const [badge, setBadge] = useState("Amazing");
  const [score, setScore] = useState(4);
  const [assignmentText, setAssignmentText] = useState("");
  const [correction, setCorrection] = useState("");
  const [startIndex, setStartIndex] = useState("");
  const [endIndex, setEndIndex] = useState("");

  const handleSubmit = () => {
    if (!correction) {
      alert("Correction is required");
      return;
    }

    onSubmit({
      assignmentText,
      correction,
      startIndex,
      endIndex,
      badge,
      score,
    });

    setAssignmentText("");
    setCorrection("");
    setStartIndex("");
    setEndIndex("");

    onClose();
  };

  const handleDiscard = () => {
    setAssignmentText("");
    setCorrection("");
    setStartIndex("");
    setEndIndex("");

    onClose();
  };

  if (!visible) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.modalContainer}>
        {/* Header */}
        <div style={styles.header}>
          <h3 style={styles.headerTitle}>Class Summary</h3>

          <button style={styles.closeBtn} onClick={handleDiscard}>
            <MdClose size={24} />
          </button>
        </div>

        {/* Assignment */}
        <div style={styles.section}>
          <label style={styles.sectionTitle}>Assignment (Optional)</label>

          <textarea
            style={styles.textArea}
            placeholder="Revise Surah Al-Fatiha ayats 1-5"
            value={assignmentText}
            onChange={(e) => setAssignmentText(e.target.value)}
          />
        </div>

        {/* Correction */}
        {/* <div style={styles.section}>
          <label style={styles.sectionTitle}>Correction *</label>

          <input
            type="number"
            style={styles.input}
            placeholder="Enter mistakes count"
            value={correction}
            onChange={(e) => setCorrection(e.target.value)}
          />
        </div> */}
        <label style={styles.badge}>Select Badge</label>
        <div style={styles.btn}>
          <button
            style={{
              backgroundColor: badge === "Amazing" ? "#d02a2a" : "#088a53",
              padding: 9,
              borderRadius: 3,
              fontSize: 13,
              color: "white",
            }}
            onClick={() => {
              setScore(4);
              setBadge("Amazing");
              setCorrection("No Mistake");
            }}
          >
            {" "}
            Amazing
          </button>
          <button
            style={{
              backgroundColor: badge === "Good" ? "#c2b7b7" : "#088a53",
              padding: 9,
              borderRadius: 3,
            }}
            onClick={() => {
              setScore(3);
              setBadge("Good");
              setCorrection("Mistake Below 5");
            }}
          >
            {" "}
            Good
          </button>
          <button
            style={{
              backgroundColor: badge === "Satisfactory" ? "#c2b7b7" : "#088a53",
              padding: 9,
              borderRadius: 3,
            }}
            onClick={() => {
              setScore(2);
              setBadge("Satisfactory");
              setCorrection("Mistake Between 5 and 10");
            }}
          >
            {" "}
            Satisfactory
          </button>
          <button
            style={{
              backgroundColor:
                badge === "Need Improvements" ? "#c2b7b7" : "#088a53",
              padding: 9,
              borderRadius: 3,
            }}
            onClick={() => {
              setScore(1);
              setBadge("Need Improvements");
              setCorrection("Mistake Above 10");
            }}
          >
            {" "}
            Need improvements
          </button>
        </div>

        {/* Ayat Range */}
        <div style={styles.section}>
          <label style={styles.sectionTitle}>Start Ayat</label>

          <select
            style={styles.dropdown}
            value={startIndex}
            onChange={(e) => setStartIndex(e.target.value)}
          >
            <option value="">Select Start Ayat</option>

            {lessonData?.map((item) => (
              <option key={item.VerseID} value={item.VerseID}>
                {item.AyahText}
              </option>
            ))}
          </select>

          <select
            style={styles.dropdown}
            value={endIndex}
            onChange={(e) => setEndIndex(e.target.value)}
          >
            <option value="">Select End Ayat</option>

            {lessonData?.map((item) => (
              <option key={item.VerseID} value={item.VerseID}>
                {item.AyahText}
              </option>
            ))}
          </select>
        </div>

        {/* Buttons */}
        <div style={styles.buttonRow}>
          <button
            style={{ ...styles.btn, ...styles.discardBtn }}
            onClick={handleDiscard}
          >
            Discard
          </button>

          <button
            style={{ ...styles.btn, ...styles.submitBtn }}
            onClick={handleSubmit}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "16px",
    zIndex: 999,
  },

  modalContainer: {
    backgroundColor: "#FFF",
    borderRadius: "16px",
    padding: "20px",
    width: "100%",
    maxWidth: "550px",
    maxHeight: "90vh",
    overflowY: "auto",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  headerTitle: {
    margin: 0,
    fontSize: "20px",
    fontWeight: "600",
  },

  closeBtn: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
  },

  section: {
    marginBottom: "18px",
  },

  sectionTitle: {
    display: "block",
    marginBottom: "8px",
    fontWeight: "600",
    color: "#334155",
  },

  input: {
    width: "100%",
    height: "48px",
    border: "1px solid #E2E8F0",
    borderRadius: "10px",
    padding: "0 12px",
    backgroundColor: "#F9FAFB",
  },

  textArea: {
    width: "100%",
    minHeight: "100px",
    border: "1px solid #E2E8F0",
    borderRadius: "10px",
    padding: "12px",
    resize: "vertical",
    backgroundColor: "#F9FAFB",
  },

  dropdown: {
    width: "100%",
    height: "48px",
    border: "1px solid #E2E8F0",
    borderRadius: "10px",
    padding: "0 10px",
    marginTop: "8px",
    backgroundColor: "#F9FAFB",
  },

  buttonRow: {
    display: "flex",
    gap: "10px",
    marginTop: "20px",
  },

  btn: {
    flex: 1,
    
    padding: "14px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
  },

  discardBtn: {
    backgroundColor: "#E5E7EB",
    color: "#374151",
  },

  submitBtn: {
    backgroundColor: "#2563EB",
    color: "#FFF",
  },
  badgebtn: {
    marginTop: "12px",
    padding: "12px",
    borderRadius: "12px",
    border: "1px solid rgba(239,68,68,0.4)",
    background: "rgba(239,68,68,0.1)",
    color: "#fecaca",
    fontWeight: "600",
    fontSize: "13px",
    cursor: "pointer",
    transition: "0.3",

    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    fontSize: "16px",
  },
};
