import { useState } from "react";

export default function TaskPanel({ tasks, setTasks, activeTaskId, setActiveTaskId }) {
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    const text = newTask.trim();
    if (!text) return;
    setTasks((ts) => [
      ...ts,
      { id: Date.now(), text, done: false, pomos: 0 },
    ]);
    setNewTask("");
  };

  const toggleTask = (id) =>
    setTasks((ts) =>
      ts.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );

  const removeTask = (id) => {
    setTasks((ts) => ts.filter((t) => t.id !== id));
    if (activeTaskId === id) setActiveTaskId(null);
  };

  const handleSelect = (id) =>
    setActiveTaskId((prev) => (prev === id ? null : id));

  return (
    <div className="panel" style={{ flex: 1 }}>
      <h2 className="panel-title">Tasks</h2>

      {/* Add task row */}
      <div className="task-input-row">
        <input
          className="task-input"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          placeholder="Add a task..."
        />
        <button className="btn-add-task" onClick={addTask}>+</button>
      </div>

      {/* Task list */}
      <div className="task-list">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`task-item ${activeTaskId === task.id ? "active" : ""}`}
            onClick={() => handleSelect(task.id)}
          >
            {/* Checkbox */}
            <button
              className={`task-check ${task.done ? "checked" : ""}`}
              onClick={(e) => { e.stopPropagation(); toggleTask(task.id); }}
              aria-label={task.done ? "Mark incomplete" : "Mark complete"}
            >
              {task.done ? "✓" : ""}
            </button>

            {/* Text */}
            <span className={`task-text ${task.done ? "done" : ""}`}>
              {task.text}
            </span>

            {/* Pomo counter */}
            {task.pomos > 0 && (
              <span className="pomo-badge">×{task.pomos}</span>
            )}

            {/* Remove */}
            <button
              className="btn-remove-task"
              onClick={(e) => { e.stopPropagation(); removeTask(task.id); }}
              aria-label="Remove task"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {activeTaskId && (
        <p className="active-task-hint">✦ Active task selected</p>
      )}
    </div>
  );
}
