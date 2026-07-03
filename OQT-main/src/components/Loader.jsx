import React from "react";

export default function Loader({ message = "Loading..." }) {
  return (
    <div style={styles.loaderContainer}>
      <div style={styles.loaderBox}>
        <div style={styles.spinner}></div>

        <p style={styles.text}>{message}</p>
      </div>
    </div>
  );
}

const styles = {
  loaderContainer: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },

  loaderBox: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "12px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    minWidth: "180px",
  },

  spinner: {
    width: "40px",
    height: "40px",
    border: "4px solid #ddd",
    borderTop: "4px solid #2563EB",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },

  text: {
    marginTop: "15px",
    fontSize: "15px",
    color: "#333",
  },
};