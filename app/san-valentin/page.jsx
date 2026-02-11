"use client";

import { useState, useCallback } from "react";

export default function SanValentinPage() {
  const [scale, setScale] = useState(1);
  const [noPos, setNoPos] = useState({ left: "50%", top: "80%" });
  const [accepted, setAccepted] = useState(false);

  const handleNo = useCallback(() => {
    setScale((prev) => prev + 0.2);
    setNoPos({
      left: Math.random() * 80 + "%",
      top: Math.random() * 80 + "%",
    });
  }, []);

  const handleYes = useCallback(() => {
    setAccepted(true);
  }, []);

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <h1 style={styles.heading}>¿Quieres ser mi San Valentín? 💘</h1>

        {!accepted ? (
          <div style={styles.buttons}>
            <button
              onClick={handleYes}
              style={{
                ...styles.button,
                ...styles.yesBtn,
                transform: `translate(-50%, -50%) scale(${scale})`,
              }}
            >
              Sí 💖
            </button>
            <button
              onClick={handleNo}
              style={{
                ...styles.button,
                ...styles.noBtn,
                left: noPos.left,
                top: noPos.top,
              }}
            >
              No 😢
            </button>
          </div>
        ) : (
          <div style={styles.message}>
            💕 <strong>13 de febrero</strong> 💕
            <br />
            <br />
            Ponte más bonita ✨
            <br />
            Te amo, flaca 💖
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  body: {
    margin: 0,
    minHeight: "100vh",
    background: "linear-gradient(#ffccd5, #ffe6f0)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Arial', sans-serif",
  },
  container: {
    textAlign: "center",
    width: "100%",
    maxWidth: 400,
  },
  heading: {
    color: "#c9184a",
    marginBottom: 40,
  },
  buttons: {
    position: "relative",
    height: 200,
  },
  button: {
    padding: "18px 32px",
    fontSize: 20,
    border: "none",
    borderRadius: 15,
    cursor: "pointer",
    position: "absolute",
  },
  yesBtn: {
    background: "#ff4d6d",
    color: "white",
    left: "50%",
    top: "50%",
  },
  noBtn: {
    background: "#adb5bd",
    color: "#000",
    transform: "translate(-50%, -50%)",
  },
  message: {
    fontSize: 22,
    color: "#a4133c",
    padding: 20,
  },
};
