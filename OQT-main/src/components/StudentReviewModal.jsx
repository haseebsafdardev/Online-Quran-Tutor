import React, { useState } from "react";
import { MdClose, MdStar, MdStarBorder } from "react-icons/md";

export default function StudentReviewModal({
  visible,
  onClose,
  onSubmit,
}) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = () => {
    if (rating === 0) return;

    onSubmit({
      rating,
      comment,
    });

    setRating(0);
    setComment("");
  };

  if (!visible) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.modalContainer}>
        {/* Header */}
        <div style={styles.header}>
          <h3 style={styles.title}>Rate Student Performance</h3>

          <button style={styles.iconBtn} onClick={onClose}>
            <MdClose size={24} />
          </button>
        </div>

        {/* Stars */}
        <div style={styles.starSection}>
          {[...Array(5)].map((_, index) => (
            <button
              key={index}
              style={styles.starButton}
              onClick={() => setRating(index + 1)}
            >
              {index < rating ? (
                <MdStar size={40} color="#FFD700" />
              ) : (
                <MdStarBorder size={40} color="#BDC3C7" />
              )}
            </button>
          ))}

          <p style={styles.ratingLabel}>
            {rating} / 5 Stars
          </p>
        </div>

        {/* Comment */}
        <textarea
          style={styles.input}
          placeholder="Write a comment (optional)..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        {/* Footer */}
        <div style={styles.footer}>
          <button
            style={{ ...styles.button, ...styles.discardButton }}
            onClick={onClose}
          >
            Discard
          </button>

          <button
            style={{ ...styles.button, ...styles.submitButton }}
            onClick={handleSubmit}
          >
            Submit Review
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
    padding: "20px",
    zIndex: 999,
  },

  modalContainer: {
    width: "100%",
    maxWidth: "500px",
    backgroundColor: "#fff",
    borderRadius: "15px",
    padding: "20px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  title: {
    margin: 0,
    fontSize: "20px",
  },

  iconBtn: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
  },

  starSection: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: "20px",
  },

  starButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
  },

  ratingLabel: {
    width: "100%",
    textAlign: "center",
    marginTop: "10px",
    color: "#7f8c8d",
    fontWeight: "600",
  },

  input: {
    width: "100%",
    height: "100px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "12px",
    resize: "none",
    marginBottom: "20px",
  },

  footer: {
    display: "flex",
    gap: "10px",
  },

  button: {
    flex: 1,
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  discardButton: {
    backgroundColor: "#f2f2f2",
    color: "#666",
  },

  submitButton: {
    backgroundColor: "#4CAF50",
    color: "#fff",
  },
};