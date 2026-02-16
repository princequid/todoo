import { useState } from 'react'
import './App.css'

function App() {
  // State to store all tasks
  // Each task is an object: { id, text, completed }
  const [tasks, setTasks] = useState([])

  // State to store the input field value
  const [inputValue, setInputValue] = useState('')

  // Counter for generating unique IDs for new tasks
  const [nextId, setNextId] = useState(1)

  // Function to add a new task
  const addTask = () => {
    // Check if input is not empty
    if (inputValue.trim() === '') {
      return
    }

    // Create a new task object
    const newTask = {
      id: nextId,
      text: inputValue,
      completed: false
    }

    // Add the new task to the tasks array
    setTasks([...tasks, newTask])

    // Increase the ID counter for the next task
    setNextId(nextId + 1)

    // Clear the input field
    setInputValue('')
  }

  // Function to toggle the completed status of a task
  const toggleTask = (id) => {
    // Map over all tasks and toggle the completed status of the matching task
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        // Toggle the completed status
        return { ...task, completed: !task.completed }
      }
      return task
    })

    setTasks(updatedTasks)
  }

  // Function to delete a task
  const deleteTask = (id) => {
    // Filter out the task with the matching ID
    const filteredTasks = tasks.filter((task) => task.id !== id)
    setTasks(filteredTasks)
  }

  // Function to handle Enter key in input field
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask()
    }
  }

  return (
    <div className="app-container">
      {/* Header */}
      <h1 className="title">My Todo List</h1>

      {/* Input section to add new tasks */}
      <div className="input-section">
        <input
          type="text"
          className="input-field"
          placeholder="Enter a new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button className="add-btn" onClick={addTask}>
          Add
        </button>
      </div>

      {/* Task list section */}
      <div className="tasks-container">
        {tasks.length === 0 ? (
          // Show this message if there are no tasks
          <p className="empty-message">No tasks yet. Add one to get started!</p>
        ) : (
          // Show the list of tasks
          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task.id} className="task-item">
                {/* Task text */}
                <span
                  className={`task-text ${task.completed ? 'completed' : ''}`}
                >
                  {task.text}
                </span>

                {/* Button section for Complete and Delete */}
                <div className="task-buttons">
                  {/* Complete button - shows different text based on status */}
                  <button
                    className={`complete-btn ${task.completed ? 'completed' : ''}`}
                    onClick={() => toggleTask(task.id)}
                  >
                    {task.completed ? 'Undo' : 'Complete'}
                  </button>

                  {/* Delete button */}
                  <button
                    className="delete-btn"
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Task counter */}
      {tasks.length > 0 && (
        <div className="task-counter">
          Total Tasks: {tasks.length} | Completed: {tasks.filter((t) => t.completed).length}
        </div>
      )}
    </div>
  )
}

export default App
