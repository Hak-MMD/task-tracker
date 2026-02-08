import TaskItem from "./TaskItem";

export default function TaskList({
  tasks,
  filter,
  onToggleComplete,
  onDeleteTask,
  onChangeFilter,
}) {
  // Filter tasks based on the selected filter (active or completed)
  const filteredTasks =
    filter === "active"
      ? tasks.filter((t) => !t.completed)
      : tasks.filter((t) => t.completed);

  return (
    <div>
      {/* Filter buttons */}
      <div style={{ marginBottom: "16px" }}>
        <button
          onClick={() => onChangeFilter("active")}
          style={{
            padding: "6px 12px",
            marginRight: "8px",
            borderRadius: "4px",
            border: "none",
            backgroundColor: filter === "active" ? "#0070f3" : "#ccc",
            color: "white",
            cursor: "pointer",
          }}
        >
          Show Active
        </button>

        <button
          onClick={() => onChangeFilter("completed")}
          style={{
            padding: "6px 12px",
            borderRadius: "4px",
            border: "none",
            backgroundColor: filter === "completed" ? "#0070f3" : "#ccc",
            color: "white",
            cursor: "pointer",
          }}
        >
          Show Completed
        </button>
      </div>

      {/* If no tasks match the filter, show a message */}
      {filteredTasks.length === 0 ? (
        <p>No tasks in this view.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {/* Render each task using TaskItem */}
          {filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleComplete={onToggleComplete}
              onDeleteTask={onDeleteTask} // Pass delete handler
            />
          ))}
        </ul>
      )}
    </div>
  );
}
