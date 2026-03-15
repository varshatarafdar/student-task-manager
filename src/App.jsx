import React, { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import TaskItem from './components/TaskItem';

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('low');
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [darkMode, setDarkMode] = useState(false);

  // 1️⃣  read once on mount
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('tasks')) || [];
      setTasks(saved);
    } catch (err) {
      console.error('Could not parse tasks from localStorage', err);
    }
  }, []);

  // 2️⃣  persist whenever tasks change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  /* ───────────────────────── CRUD helpers ──────────────────────── */
  const addTask = () => {
    if (!text.trim()) return;

    setTasks(prev => [
      ...prev,
      {
        id: uuidv4(),
        text: text.trim(),
        dueDate,
        priority,
        completed: false,
      },
    ]);

    setText('');
    setDueDate('');
    setPriority('low');
  };

  const toggleComplete = id =>
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );

  const deleteTask = id => setTasks(prev => prev.filter(t => t.id !== id));

  /* ───────────────────────── Derived list ──────────────────────── */
  const filteredTasks = tasks.filter(task => {
    const matchSearch = task.text
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchFilter =
      filter === 'all' ||
      (filter === 'completed' && task.completed) ||
      (filter === 'pending' && !task.completed);

    return matchSearch && matchFilter;
  });

  /* ──────────────────────────── UI ─────────────────────────────── */
  return (
    <div className={`${darkMode ? 'dark' : ''}`}>
      <div className="min-h-screen p-6 bg-gray-100 dark:bg-gray-900 transition-all">
        <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-3xl shadow-2xl">
          {/* ─── Header ─── */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold dark:text-white tracking-wide">
              📚 Student Task Manager
            </h1>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-3 py-1 text-sm rounded-full bg-gray-300 dark:bg-gray-700 dark:text-white hover:scale-105 transition"
            >
              {darkMode ? '☀ Light Mode' : '🌙 Dark Mode'}
            </button>
          </div>

          {/* ─── Add Task ─── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <input
              type="text"
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Enter task..."
              className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg"
            />
            <input
              type="date"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg"
            />
            <select
              value={priority}
              onChange={e => setPriority(e.target.value)}
              className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <button
              onClick={addTask}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 hover:scale-105 transition-transform"
            >
              ➕ Add
            </button>
          </div>

          {/* ─── Search ─── */}
          <input
            type="text"
            placeholder="🔍 Search tasks..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="p-2 w-full border border-gray-300 dark:border-gray-600 rounded-lg mb-4"
          />

          {/* ─── Filters ─── */}
          <div className="flex gap-3 mb-4 justify-center sm:justify-start">
            {['all', 'completed', 'pending'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1 rounded-full font-semibold hover:scale-105 transition ${
                  filter === f
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 dark:text-white'
                }`}
              >
                {f[0].toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          {/* ─── Task List ─── */}
          {filteredTasks.length ? (
            filteredTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleComplete}
                onDelete={deleteTask}
              />
            ))
          ) : (
            <p className="text-center text-gray-500 dark:text-gray-400 mt-8 italic text-lg">
              🎉 No tasks found. Add a new one!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
