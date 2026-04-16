import { useState } from "react";

function TaskManager() {
  const [tasks, setTasks] = useState([]);

  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim() === "") return; 

    const newTask = {
      id: Date.now(),      
      title: input,        
      completed: false     
    };

    setTasks([...tasks, newTask]); 
    setInput("");                  
  };

  const toggleTaskCompletion = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed } 
          : task 
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="task-container">
      <h1>Task Manager</h1>

      {/* Input to add new task */}
      <div className="task-input">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a new task..."
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      {/* Task count */}
      <p className="task-count">
        {tasks.filter((t) => t.completed).length} of {tasks.length} tasks completed
      </p>

      {/* Task list */}
      <ul className="task-list">
        {tasks.length === 0 && (
          <p className="task-empty">No tasks yet. Add one above!</p>
        )}
        {tasks.map((task) => (
          <li key={task.id} className={`task-item ${task.completed ? "completed" : ""}`}>
            <span className="task-title">{task.title}</span>
            <div className="task-actions">
              <button onClick={() => toggleTaskCompletion(task.id)}>
                {task.completed ? "Undo" : "Complete"}
              </button>
              <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskManager;