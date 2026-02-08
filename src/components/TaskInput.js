import { useState } from "react";

export default function TaskInput({ onAddTask }) {
  // State for the input text and any validation error message
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate that the task text is not empty
    if (text.trim() === "") {
      setError("Task cannot be empty.");
      return;
    }
    //pass the new text up to the parent component
    onAddTask(text.trim());
    setText("");
    setError("");
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="Enter a new task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{
            flex: 1,
            padding: "8px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "8px 16px",
            borderRadius: "4px",
            border: "none",
            backgroundColor: "#0070f3",
            color: "white",
            cursor: "pointer",
          }}
        >
          Add Task
        </button>
      </form>
      {error && <p style={{ color: "red", marginTop: "8px" }}>{error}</p>}
    </div>
  );
}
