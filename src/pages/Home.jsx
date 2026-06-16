import { useState, useEffect } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

function Home() {
  const username = localStorage.getItem("username");

  // Load tasks from localStorage when page loads
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // Save tasks whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskName) => {
    const newTask = {
      id: Date.now(),
      name: taskName,
      status: "Pending",
    };

    setTasks([...tasks, newTask]);
  };

  const toggleStatus = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status:
                task.status === "Pending"
                  ? "Completed"
                  : "Pending",
            }
          : task
      )
    );
  };

  return (
    <div className="p-5">
      <h1 className="text-3xl">
        Welcome, {username} 🎉
      </h1>

      <h3>Total Tasks: {tasks.length}</h3>

      <TaskForm addTask={addTask} />

      <TaskList
        tasks={tasks}
        toggleStatus={toggleStatus}
      />
    </div>
  );
}

export default Home;