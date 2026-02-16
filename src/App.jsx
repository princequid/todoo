import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])

  const [inputValue, setInputValue] = useState('')

  const [nextId, setNextId] = useState(1)

  const addTask = () => {
    if (inputValue.trim() === '') {
      return
    }

    const newTask = {
      id: nextId,
      text: inputValue,
      completed: false
    }

    setTasks([...tasks, newTask])

    setNextId(nextId + 1)

    setInputValue('')
  }

  const toggleTask = (id) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, completed: !task.completed }
      }
      return task
    })

    setTasks(updatedTasks)
  }

  const deleteTask = (id) => {
    const filteredTasks = tasks.filter((task) => task.id !== id)
    setTasks(filteredTasks)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask()
    }
  }

  return (
    <div className="app-container">
      <h1 className="title">My Todo List</h1>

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

      <div className="tasks-container">
        {tasks.length === 0 ? (
          <p className="empty-message">No tasks yet. Add one to get started!</p>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task.id} className="task-item">
                <span
                  className={`task-text ${task.completed ? 'completed' : ''}`}
                >
                  {task.text}
                </span>

                <div className="task-buttons">
                  <button
                    className={`complete-btn ${task.completed ? 'completed' : ''}`}
                    onClick={() => toggleTask(task.id)}
                  >
                    {task.completed ? 'Undo' : 'Complete'}
                  </button>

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

      {tasks.length > 0 && (
        <div className="task-counter">
          Total Tasks: {tasks.length} | Completed: {tasks.filter((t) => t.completed).length}
        </div>
      )}
    </div>
  )
}

export default App
