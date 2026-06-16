import TaskItem from "./TaskItem";

function TaskList({ tasks, toggleStatus }) {

  return (

    <>
      {
        tasks.length === 0
        ? <h2>No Tasks Available</h2>
        :
        tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            toggleStatus={toggleStatus}
          />
        ))
      }
    </>
  );
}

export default TaskList;