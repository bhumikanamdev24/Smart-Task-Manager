import React from "react";
import TaskCard from "./TaskCard";

const TaskList = ({ tasks, onDelete, onToggleComplete }) => {
  return (
    <div className="mt-6 space-y-4">
      {tasks.length === 0 ? (
        <p className="text-gray-500 text-center text-lg">No tasks yet.</p>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={onDelete}
            onToggleComplete={onToggleComplete}
          />
        ))
      )}
    </div>
  );
};

export default TaskList;
