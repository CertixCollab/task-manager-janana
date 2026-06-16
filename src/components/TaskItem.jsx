function TaskItem({ task, toggleStatus }) {

  return (

    <div className="border p-3 my-2">

      <h3>{task.name}</h3>

      <p>Status : {task.status}</p>

      <button
        onClick={() => toggleStatus(task.id)}
        className="bg-purple-500 text-white p-2 mt-2"
      >
        Change Status
      </button>

    </div>
  );
}

export default TaskItem;