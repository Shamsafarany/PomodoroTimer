import { SettingsContext } from "/Users/shamsafarany/Desktop/roadmap/PomodoroTimer/pomodoroTimer/src/Context/settingsContext.js";
import React, { useContext, useState } from "react";

function EditTime({
  pomodoroMinutes,
  shortBreakMinutes,
  longBreakMinutes,
  onChange,
}) {
  const { showSettings } = useContext(SettingsContext);
  const { toggleSettings } = useContext(SettingsContext);

  const [pomodoro, setPomodoro] = useState(pomodoroMinutes);
  const [shortBreak, setShortBreak] = useState(shortBreakMinutes);
  const [longBreak, setLongBreak] = useState(longBreakMinutes);
  const handleSubmit = (e) => {
    e.preventDefault();
    onChange({ pomodoro, shortBreak, longBreak });
    toggleSettings();
  };
  return (
    <>
      <div className={`edit-time ${showSettings ? "visible" : ""}`}>
        {showSettings && (
          <form className="edit-form" onSubmit={handleSubmit}>
            <label>
              Pomodoro (minutes)
              <input
                type="number"
                value={pomodoro}
                onChange={(e) => setPomodoro(Number(e.target.value))}
                min="1"
              />
            </label>

            <label>
              Short Break (minutes)
              <input
                type="number"
                value={shortBreak}
                onChange={(e) => setShortBreak(Number(e.target.value))}
                min="1"
              />
            </label>

            <label>
              Long Break (minutes)
              <input
                type="number"
                value={longBreak}
                onChange={(e) => setLongBreak(Number(e.target.value))}
                min="1"
              />
            </label>

            <button type="submit" className="save-btn" onSubmit={handleSubmit}>
              Save
            </button>
          </form>
        )}
      </div>
    </>
  );
}

export default EditTime;
