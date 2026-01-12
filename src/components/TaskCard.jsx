import React from "react";

const priorityColor = {
  low: "bg-green-100 text-green-800",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-red-100 text-red-800",
};

const TaskCard = ({ task, onDelete, onToggleComplete }) => {
  return (
    <div
      className={`flex justify-between items-center p-4 rounded-xl shadow-md border ${
        task.completed ? "bg-green-50" : "bg-white"
      }`}
    >
      <div className="flex items-center gap-4">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggleComplete(task.id)}
          className="w-5 h-5 accent-blue-600"
        />
        <div>
          <h3
            className={`font-medium ${
              task.completed ? "line-through text-gray-400" : "text-gray-800"
            }`}
          >
            {task.title}
          </h3>
          {task.dueDate && (
            <p className="text-sm text-gray-500">Due: {task.dueDate}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span
          className={`px-2 py-1 rounded-full text-xs font-semibold ${
            priorityColor[task.priority]
          }`}
        >
          {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
        </span>

        <button
          onClick={() => onDelete(task.id)}
          className="text-red-600 font-semibold hover:text-red-800 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
