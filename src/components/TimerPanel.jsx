import { useState, useEffect, useRef } from "react";
import CircleTimer from "./CircleTimer";

const MODES = {
  focus: { label: "Focus",       mins: 25, color: "var(--accent)" },
  short: { label: "Short break", mins: 5,  color: "var(--blue)"   },
  long:  { label: "Long break",  mins: 15, color: "var(--amber)"  },
};

function pad(n) {
  return String(n).padStart(2, "0");
}

export default function TimerPanel({ sessions, onSessionComplete }) {
  const [mode, setMode]               = useState("focus");
  const [secondsLeft, setSecondsLeft] = useState(MODES.focus.mins * 60);
  const [running, setRunning]         = useState(false);
  const intervalRef                   = useRef(null);

  const totalSecs  = MODES[mode].mins * 60;
  const progress   = (totalSecs - secondsLeft) / totalSecs;
  const modeColor  = MODES[mode].color;
  const mins       = Math.floor(secondsLeft / 60);
  const secs       = secondsLeft % 60;

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((s) => {
          if (s <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            if (mode === "focus") onSessionComplete(MODES.focus.mins);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running, mode, onSessionComplete]);

  const switchMode = (m) => {
    setMode(m);
    setRunning(false);
    setSecondsLeft(MODES[m].mins * 60);
  };

  const handleReset = () => {
    setRunning(false);
    setSecondsLeft(MODES[mode].mins * 60);
  };

  return (
    <div
      className="panel"
      style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}
    >
      {/* Mode switcher */}
      <div className="mode-switcher">
        {Object.entries(MODES).map(([key, val]) => (
          <button
            key={key}
            onClick={() => switchMode(key)}
            className={`mode-btn ${mode === key ? "active" : ""}`}
            style={{ color: mode === key ? modeColor : undefined }}
          >
            {val.label}
          </button>
        ))}
      </div>

      {/* Circle + time display */}
      <div style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
        <CircleTimer progress={progress} color={modeColor} />
        <div
          className={running ? "pulse" : ""}
          style={{ position: "absolute", textAlign: "center" }}
        >
          <div className="timer-display" style={{ color: modeColor }}>
            {pad(mins)}:{pad(secs)}
          </div>
          <div className="timer-label">{MODES[mode].label.toLowerCase()}</div>
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: "flex", gap: 10 }}>
        <button
          className="btn-start"
          onClick={() => setRunning((r) => !r)}
          style={{ background: modeColor }}
        >
          {running ? "Pause" : "Start"}
        </button>
        <button className="btn-reset" onClick={handleReset}>
          Reset
        </button>
      </div>

      {/* Stats */}
      <div className="stat-mini-grid">
        <div className="stat-mini">
          <p className="stat-mini-label">sessions today</p>
          <p className="stat-mini-value" style={{ color: modeColor }}>{sessions}</p>
        </div>
        <div className="stat-mini">
          <p className="stat-mini-label">minutes focused</p>
          <p className="stat-mini-value" style={{ color: modeColor }}>{sessions * 25}</p>
        </div>
      </div>
    </div>
  );
}
