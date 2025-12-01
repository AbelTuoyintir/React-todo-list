import React, { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Learn React', completed: false },
    { id: 2, title: 'Build a To-Do App', completed: false },
    { id: 3, title: 'Profit!', completed: false }
  ]);

  const [newTask, setNewTask] = useState('');
  
  const addTask = () => {
    if (newTask.trim() === '') return;

    const newTaskObj = {
      id: Date.now(),
      title: newTask,
      completed: false
    };

    setTasks([...tasks, newTaskObj]);
    setNewTask('');
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleCompletion = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <div className="App">
      <h1>Task Manager</h1>

      {/* add task section */}
      <div className="add-task">
        <input 
          type="text" 
          value={newTask} 
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter a new task" 
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      {/* task list section */}
      <div className="task-list">
        {tasks.map(task => (
          <div key={task.id} className="task">
            <input 
              type="checkbox" 
              checked={task.completed} 
              onChange={() => toggleCompletion(task.id)} 
            />

            <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
              {task.title}
            </span>

            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
