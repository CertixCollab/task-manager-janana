import { useState } from "react";

function TaskForm({ addTask }) {

  const [task, setTask] = useState("");

  const handleAdd = () => {

    if(task.trim() !== "") {

      addTask(task);

      setTask("");
    }
  };

  return (
    <div className="my-5">

      <input
        type="text"
        value={task}
        onChange={(e)=>setTask(e.target.value)}
        placeholder="Task Name"
        className="border p-2"
      />

      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white p-2 ml-2"
      >
        Add Task
      </button>

    </div>
  );
}

export default TaskForm;