import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Base_URL } from "../../Config";


export default function ValidateEmail() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const onCheck = async () => {
    if (!email) {
      alert("Please fill the form first!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${Base_URL}auth/validate-email?email=${email}`
      );

      const data = await response.json();

      if (response.ok) {
        navigate("/update-password", { state: { userid: data?.userid } });
      } else {
        alert("Invalid Email!");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
      setEmail("");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => navigate(-1)}>
          ←
        </button>
        <h2 style={styles.title}>Validate Email</h2>
      </div>

      <div style={styles.body}>
        <input
          style={styles.input}
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button style={styles.button} onClick={onCheck} disabled={loading}>
          {loading ? "Checking..." : "Check"}
        </button>
      </div>

      {loading && (
        <div style={styles.loader}>
          <div className="spinner" />
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f5f5f5",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    display: "flex",
    alignItems: "center",
    padding: "15px",
    backgroundColor: "#1f4f46",
    color: "white",
  },
  backBtn: {
    marginRight: "10px",
    fontSize: "18px",
    cursor: "pointer",
    background: "transparent",
    border: "none",
    color: "white",
  },
  title: {
    margin: 0,
    fontSize: "18px",
  },
  body: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: "15px",
  },
  input: {
    width: "300px",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
  },
  button: {
    width: "150px",
    padding: "10px",
    backgroundColor: "#1f4f46",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  loader: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
  },
};