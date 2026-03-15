import React from 'react';
import { Trash2, CheckCircle2, Circle } from 'lucide-react';

function TaskItem({ task, onToggle, onDelete }) {
  const { id, text, dueDate, priority, completed } = task;

  const priorityStyles = {
    high: 'bg-red-200 text-red-800',
    medium: 'bg-yellow-200 text-yellow-800',
    low: 'bg-green-200 text-green-800',
  };

  return (
    <div
      className={`animate-fadeIn transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg ${
        completed ? 'bg-green-100 dark:bg-green-800' : 'bg-white dark:bg-gray-700'
      } p-4 mb-3 rounded-xl shadow-md flex items-center justify-between`}
    >
      <div className="flex items-start gap-3">
        <button onClick={() => onToggle(id)} className="mt-1" aria-label="Toggle complete">
          {completed ? (
            <CheckCircle2 className="text-green-600" />
          ) : (
            <Circle className="text-gray-400" />
          )}
        </button>

        <div>
          <h3
            className={`font-medium ${
              completed ? 'line-through text-gray-400' : 'text-gray-800 dark:text-white'
            }`}
          >
            {text}
          </h3>
          <div className="text-sm text-gray-500 dark:text-gray-300">
            Due: {dueDate || 'Not set'}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span
          className={`text-xs px-2 py-1 rounded-full font-semibold ${priorityStyles[priority]}`}
        >
          {priority}
        </span>
        <button
          onClick={() => onDelete(id)}
          className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-800 transition"
          title="Delete"
          aria-label="Delete task"
        >
          <Trash2 className="w-4 h-4 text-red-500" />
        </button>
      </div>
    </div>
  );
}
export default TaskItem;
