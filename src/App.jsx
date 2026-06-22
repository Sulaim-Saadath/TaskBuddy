import React, { useEffect, useState } from "react"; // import React and hooks needed for side effects and local state
import TaskForm from "./Components/TaskForm"; // import the task input form component
import TaskList from "./Components/TaskList"; // import the task list component
import ProgressTracker from "./Components/ProgressTracker"; // import the progress tracker component

export default function App() { // root application component
  const [tasks, setTasks] = useState([]); // state to store the list of tasks
  useEffect(() => { // save tasks to localStorage whenever tasks change or the component renders
    localStorage.setItem("tasks", JSON.stringify(tasks)); // convert tasks array to JSON string and store it
  });

  const addTask = (task) => { // handler to add a new task
    setTasks([...tasks, task]); // append the new task to the existing task list
  };

  const updateTask = (updatedTask, index) => { // handler to update an existing task
    const newTask = [...tasks]; // create a shallow copy of the tasks array
    newTask[index] = updatedTask; // replace the task at the given index
    setTasks(newTask); // update state with the modified list
  };

  const deleteTask = (index) => { // handler to delete a task by index
    setTasks(tasks.filter((_, i) => i != index)); // remove the task that matches the index
  };

  const clearTasks = () => { // handler to clear all tasks
    setTasks([]); // reset the task list to an empty array
  }
  return (
    <div> {/* app container */}
      <h1>TaskMaster</h1> {/* main heading */}
      <p>
        <i>Your friendly task Manager</i> {/* subtitle text */}
      </p>
      <TaskForm addTask={addTask} /> {/* render form and pass addTask callback */}
      {/* <TaskList tasks={tasks} /> */} {/* commented-out alternative render */}
      {/* <TaskList tasks={tasks} updateTask={updateTask} deleteTask={deleteTask} /> */} {/* commented-out render with update/delete props */}
      <TaskList tasks={tasks} updateTask={updateTask} deleteTask={deleteTask} /> {/* render task list with handlers */}
      <ProgressTracker tasks={tasks} /> {/* render progress tracker with current tasks */}
      {tasks.length > 0 && (<button onClick={clearTasks} className="clearBtn">Clear All Task</button>)} {/* show clear button only when tasks exist */}
    </div>
  );
}
