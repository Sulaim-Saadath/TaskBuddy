import React from "react"; // import React

export default function TaskList({ tasks, updateTask, deleteTask }) { // task list component receives tasks and handlers
  const toggleComplete = (index) => { // toggle task completion status
    const updatedTask = { ...tasks[index], completed: !tasks[index].completed }; // copy task and flip completed flag
    updateTask(updatedTask, index); // call parent updateTask handler
  };

  return (
    <ul className="task-list"> {/* task list wrapper */}
      {tasks.map((task, index) => ( // map over tasks array to render each item
        <li key={index} className={task.completed ? "completed" : ""}> {/* task item with completed class if needed */}
          <div>
            <span>
              {task.text} {/* display task text */}
              <small>
                ({task.priority}, {task.category}) {/* display priority and category */}
              </small>
            </span>

            <div>
              {/* Implement the complete and delete button */}
              <button onClick={() => toggleComplete(index)}> {/* toggle completion on click */}
                {task.completed ? "Undo" : "Complete"} {/* show Undo when completed, otherwise Complete */}
              </button>
              <button onClick={() => deleteTask(index)}>Delete</button> {/* delete task on click */}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
