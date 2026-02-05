import React from "react";

function NavButtons({ mode, onModeChange }) {
  return (
    <div className="nav-buttons">
      <button className="nav-btn" onClick={() => onModeChange("pomodoro")}>
        Pomodoro
      </button>
      <button
        className="nav-btn nav-btn-short"
        onClick={() => onModeChange("short")}
      >
        Short Break
      </button>
      <button
        className="nav-btn nav-btn-long"
        onClick={() => onModeChange("long")}
      >
        Long Break
      </button>
    </div>
  );
}

export default NavButtons;
