import React, { useState, useEffect } from "react";
import NavButtons from "./NavButtons";

const POMODORO_DURATION = 25 * 60; // seconds
const SHORT_BREAK_DURATION = 5 * 60;
const LONG_BREAK_DURATION = 15 * 60;

function Timer() {
  const [timer, setTimer] = useState(POMODORO_DURATION);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("pomodoro");

  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const paddedMinutes = String(minutes).padStart(2, "0");
    const paddedSeconds = String(seconds).padStart(2, "0");
    return `${paddedMinutes}:${paddedSeconds}`;
  };

  const startTimer = () => {
    setIsRunning((prev) => !prev);
  };

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div className="timer-container">
      <NavButtons/>
      <h1 className="timeDisplay">{formatTime(timer)}</h1>
      <button onClick={startTimer} className="startBtn">{isRunning ? "PAUSE" : "START"}</button>
    </div>
  );
}

export default Timer;
