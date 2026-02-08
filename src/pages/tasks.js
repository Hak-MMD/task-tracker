import { useState } from "react";
import Navbar from "../components/Navbar";
import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";

export default function TasksPage() {
  // Main task list state (array of task objects)
  const [tasks, setTasks] = useState([]);

  // Filter state: "active" or "completed"
  const [filter, setFilter] = useState("active");

  // Add a new task to the list
  const handleAddTask = (text) => {
    setTasks((prev) => [...prev, { id: Date.now(), text, completed: false }]);
  };

  // Toggle a task's completed state
  // go through the tasks and flip the completed property of the one with the matching id
  const handleToggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  // Permanently delete a completed task
  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // Change the active filter
  const handleChangeFilter = (value) => {
    setFilter(value);
  };

  return (
    <>
      <Navbar />

      <main style={{ padding: "40px", maxWidth: "600px", margin: "0 auto" }}>
        <h1>Tasks</h1>
        <p>
          Add tasks, mark them as completed, and delete completed tasks from the
          list.
        </p>

        {/* Component for adding new tasks */}
        <TaskInput onAddTask={handleAddTask} />

        {/* If no tasks exist, show a message */}
        {tasks.length === 0 ? (
          <p style={{ marginTop: "20px" }}>No tasks yet. Add one above.</p>
        ) : (
          <TaskList //Display the list, with passed props
            tasks={tasks}
            filter={filter}
            onToggleComplete={handleToggleComplete}
            onDeleteTask={handleDeleteTask}
            onChangeFilter={handleChangeFilter}
          />
        )}
      </main>
    </>
  );
}
