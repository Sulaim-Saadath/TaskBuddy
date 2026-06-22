import React, { useState } from "react"; // import React and state hook

export default function TaskForm({ addTask }) { // task form component receives addTask from parent
  const [task, setTask] = useState(""); // current task text value
  const [priority, setPriority] = useState("medium"); // selected priority value
  const [category, setCategory] = useState("general"); // selected category value

  const handlesubmit = (e) => { // handle form submission
    e.preventDefault(); // prevent page refresh
    addTask({ text: task, priority, category, completed: false }); // add new task object to parent state

    setTask(""); // reset task input
    setPriority("medium"); // reset priority select
    setCategory("general"); // reset category select
  };
  return (
    <form onSubmit={handlesubmit} className="task-form"> {/* form wrapper */}
      <div id="inp"> {/* input and submit row */}
        <input
          type="text" /* set input type */
          placeholder="Enter the task" /* input placeholder text */
          onChange={(e) => setTask(e.target.value)} /* update task state on change */
          value={task} /* bind input value to state */
        />
        <button type="submit">Add Task</button> {/* submit button */}
      </div>

      <div id="btns"> {/* row for priority and category selects */}
        <select value={priority} onChange={(e) => setPriority(e.target.value)}> {/* priority select */}
          <option value="high">High</option> {/* high priority option */}
          <option value="medium">Medium</option> {/* medium priority option */}
          <option value="low">Low</option> {/* low priority option */}
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)}> {/* category select */}
          <option value="general">General</option> {/* general category option */}
          <option value="work">Work</option> {/* work category option */}
          <option value="personal">Personal</option> {/* personal category option */}
        </select>
        {/* <h2>
          {task} {category} {priority}
        </h2> */} {/* commented-out debug display */}
      </div>
    </form>
  );
}
