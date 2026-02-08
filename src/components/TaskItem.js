import { useState } from "react";

export default function TaskItem({ task, onToggleComplete, onDeleteTask }) {
  // Local hover state for UI styling
  const [hover, setHover] = useState(false);

  return (
    <li
      // Hover effects for better UX
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 12px",
        marginBottom: "8px",
        borderRadius: "6px",
        backgroundColor: hover ? "#f0f0f0" : "white",
        border: "1px solid #ddd",
        transition: "background-color 0.2s",
      }}
    >
      {/* Task id(date) and text display */}
      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        {/* Task id(date) formated */}
        <span
          style={{
            textDecoration: task.completed ? "line-through" : "none",
            color: task.completed ? "#a4a4a4ff" : "#5a5a5aff",
            fontSize: "12px",
          }}
        >
          {new Date(task.id).toLocaleString()}
        </span>

        {/* Task text with line-through if completed */}
        <span
          style={{
            textDecoration: task.completed ? "line-through" : "none",
            color: task.completed ? "#888" : "#000",
          }}
        >
          {task.text}
        </span>
      </div>
      {/* 
        If the task is completed, show a red Delete button.
        If not completed, show the orange Mark Done button.
      */}
      {task.completed ? (
        <button
          onClick={() => onDeleteTask(task.id)} // Delete task permanently
          style={{
            padding: "6px 10px",
            borderRadius: "4px",
            border: "none",
            backgroundColor: "#e53935", // red
            color: "white",
            cursor: "pointer",
          }}
        >
          Delete
        </button>
      ) : (
        <button
          onClick={() => onToggleComplete(task.id)} // Mark task as completed
          style={{
            padding: "6px 10px",
            borderRadius: "4px",
            border: "none",
            backgroundColor: "#ff9800", // orange
            color: "white",
            cursor: "pointer",
          }}
        >
          Mark Done
        </button>
      )}
    </li>
  );
}
