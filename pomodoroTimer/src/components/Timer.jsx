import React, { useState, useEffect } from "react";
import NavButtons from "./NavButtons";
import SessionTracker from "./SessionTracker";
import EditTime from "./EditTime";

const POMODORO_DURATION = 25 * 60; // seconds
const SHORT_BREAK_DURATION = 5 * 60;
const LONG_BREAK_DURATION = 15 * 60;

function Timer() {
  const [timer, setTimer] = useState(POMODORO_DURATION);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("pomodoro");
  const [completedPomodoros, setCompletedPomodoros] = useState(0);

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

  const handleModeChange = (newMode) => {
    setMode(newMode);
    setIsRunning(false);

    switch (newMode) {
      case "pomodoro":
        setTimer(POMODORO_DURATION);
        break;
      case "short":
        setTimer(SHORT_BREAK_DURATION);
        break;
      case "long":
        setTimer(LONG_BREAK_DURATION);
        break;
      default:
        setTimer(POMODORO_DURATION);
    }
  };

  useEffect(() => {
    const previousBodyColor = document.body.style.backgroundColor;
    const container = document.querySelector(".timer-container");
    const previousContainerColor = container?.style.backgroundColor;

    let bodyColor;
    let containerColor;

    switch (mode) {
      case "pomodoro":
        bodyColor = "#3b1f68"; // purple
        containerColor = "#5b2e9d"; // lighter purple
        break;
      case "short":
        bodyColor = "#b33951"; // warm red
        containerColor = "#d95b72"; // lighter warm red
        break;
      case "long":
        bodyColor = "#1f3c88"; // blue
        containerColor = "#3057b3"; // lighter blue
        break;
      default:
        bodyColor = "#3b1f68";
        containerColor = "#5b2e9d";
    }

    document.body.style.backgroundColor = bodyColor;
    if (container) {
      container.style.backgroundColor = containerColor;
    }

    return () => {
      document.body.style.backgroundColor = previousBodyColor;
      if (container) {
        container.style.backgroundColor = previousContainerColor;
      }
    };
  }, [mode]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          if (mode === "pomodoro") {
            setCompletedPomodoros((count) => count + 1);
          }
          setIsRunning(false); // stop when timer hits zero
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, mode]);

  const getModeMessage = () => {
    switch (mode) {
      case "pomodoro":
        return "Time to focus";
      case "short":
        return "Take a short break";
      case "long":
        return "Enjoy a long break";
      default:
        return "";
    }
  };

  return (
    <>
      <div className={`timer-container mode-${mode}`}>
        <NavButtons mode={mode} onModeChange={handleModeChange} />
        <EditTime
          pomodoroMinutes={POMODORO_DURATION / 60}
          shortBreakMinutes={SHORT_BREAK_DURATION / 60}
          longBreakMinutes={LONG_BREAK_DURATION / 60}
          onChange={() => {}}
        />
        <h1 className="timeDisplay">{formatTime(timer)}</h1>
        <button onClick={startTimer} className="startBtn">
          {isRunning ? "PAUSE" : "START"}
        </button>
      </div>
      <p className="mode-message">{getModeMessage()}</p>
      <SessionTracker completedPomodoros={completedPomodoros} />
    </>
  );
}

export default Timer;
