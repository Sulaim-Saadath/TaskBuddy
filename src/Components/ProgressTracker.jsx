import React from "react"; // import React

export default function ProgressTracker({ tasks }) { // progress tracker component receives tasks
  const completedTask = tasks.filter((task) => task.completed).length; // count completed tasks
  const totalTasks = tasks.length; // count total tasks
  const progress = totalTasks === 0 ? 0 : (completedTask / totalTasks) * 100; // calculate completion percentage
  return (
    <div className="progress-tracker"> {/* progress tracker container */}
      <p>
        {completedTask} of {totalTasks} tasks completed {/* display completed count */}
      </p>
      <div className="progress-bar"> {/* outer progress bar track */}
        <div className="progress" style={{ width: `${progress}%` }}> {/* inner progress fill width */}
        </div>
      </div>
    </div>
  );
}
