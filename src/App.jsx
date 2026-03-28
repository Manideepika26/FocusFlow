import { useState } from "react";
import Header from "./components/Header";
import TimerPanel from "./components/TimerPanel";
import TaskPanel from "./components/TaskPanel";
import HistoryPanel from "./components/HistoryPanel";
import "./index.css";

export default function App() {
  const [sessions, setSessions] = useState(0);
  const [history, setHistory] = useState([]);
  const [activeTaskId, setActiveTaskId] = useState(null);
  const [tasks, setTasks] = useState([
    { id: 1, text: "Build DevFolio hero section", done: false, pomos: 0 },
    { id: 2, text: "Fix navbar scroll behavior",  done: true,  pomos: 2 },
    { id: 3, text: "Write README for FocusFlow",  done: false, pomos: 1 },
  ]);

  const handleSessionComplete = (modeMins) => {
    setSessions((n) => n + 1);
    setHistory((h) => [
      ...h,
      {
        id: Date.now(),
        mins: modeMins,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    if (activeTaskId) {
      setTasks((ts) =>
        ts.map((t) =>
          t.id === activeTaskId ? { ...t, pomos: t.pomos + 1 } : t
        )
      );
    }
  };

  return (
    <div className="app-container">
      <Header sessions={sessions} />

      <div className="main-grid">
        <TimerPanel
          sessions={sessions}
          onSessionComplete={handleSessionComplete}
          activeTaskId={activeTaskId}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <TaskPanel
            tasks={tasks}
            setTasks={setTasks}
            activeTaskId={activeTaskId}
            setActiveTaskId={setActiveTaskId}
          />
          <HistoryPanel history={history} />
        </div>
      </div>
    </div>
  );
}
