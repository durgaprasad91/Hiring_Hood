import { useState, useEffect } from 'react'
import Loading from '../components/Loading'

export default function Todo() {
  const [task, setTask] = useState('')
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('all') 
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500)
    
    const saved = JSON.parse(localStorage.getItem('todos') || '[]')
    
    // Migrate old format (strings) to new format (objects)
    if (saved.length > 0 && typeof saved[0] === 'string') {
      const migrated = saved.map((text, i) => ({
        id: Date.now() + i,
        text,
        completed: false,
        createdAt: new Date().toISOString()
      }))
      localStorage.setItem('todos', JSON.stringify(migrated))
      setTodos(migrated)
    } else {
      setTodos(saved)
    }

    return () => clearTimeout(timer)
  }, [])

  const saveTodos = (updatedTodos) => {
    setTodos(updatedTodos)
    localStorage.setItem('todos', JSON.stringify(updatedTodos))
  }

  const addTodo = (e) => {
    e.preventDefault()
    if (!task.trim()) return

    const newTodo = {
      id: Date.now(),
      text: task.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    }

    const updated = [...todos, newTodo]
    saveTodos(updated)
    setTask('')
  }

  const toggleComplete = (id) => {
    const updated = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
    saveTodos(updated)
  }

  const removeTodo = (id) => {
    const updated = todos.filter(todo => todo.id !== id)
    saveTodos(updated)
  }

  const clearCompleted = () => {
    const updated = todos.filter(todo => !todo.completed)
    saveTodos(updated)
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const activeCount = todos.filter(t => !t.completed).length
  const completedCount = todos.filter(t => t.completed).length

  if (loading) {
    return <Loading />
  }

  return (
    <div className="todo-page">
      <div className="todo-container">
        <div className="todo-header">
          <h1>
            <span className="todo-icon">✅</span>
            Todo Application
          </h1>
          <p>Organize your tasks and stay productive</p>
        </div>

        <form onSubmit={addTodo} className="todo-input-section">
          <div className="input-wrapper">
            <input
              type="text"
              placeholder="What needs to be done?"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              className="todo-input"
            />
            <button type="submit" className="add-button">
              <span>+</span> Add Task
            </button>
          </div>
        </form>

        {todos.length > 0 && (
          <div className="todo-filters">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({todos.length})
            </button>
            <button
              className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
              onClick={() => setFilter('active')}
            >
              Active ({activeCount})
            </button>
            <button
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed ({completedCount})
            </button>
            {completedCount > 0 && (
              <button className="clear-completed" onClick={clearCompleted}>
                Clear Completed
              </button>
            )}
          </div>
        )}

        <div className="todo-list-container">
          <div className="todo-list">
            {filteredTodos.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📝</div>
                <p>
                  {todos.length === 0
                    ? "No tasks yet. Add one above to get started!"
                    : filter === 'active'
                    ? "No active tasks. Great job!"
                    : filter === 'completed'
                    ? "No completed tasks yet."
                    : "No tasks match your filter."}
                </p>
              </div>
            ) : (
              filteredTodos.map((todo) => (
                <div
                  key={todo.id}
                  className={`todo-item ${todo.completed ? 'completed' : ''}`}
                >
                  <div className="todo-content">
                    <button
                      className={`checkbox ${todo.completed ? 'checked' : ''}`}
                      onClick={() => toggleComplete(todo.id)}
                    >
                      {todo.completed && <span>✓</span>}
                    </button>
                    <span className="todo-text">{todo.text}</span>
                  </div>
                  <button
                    className="delete-button"
                    onClick={() => removeTodo(todo.id)}
                    aria-label="Delete task"
                  >
                    🗑️
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {todos.length > 0 && (
          <div className="todo-stats">
            <p>
              {activeCount} {activeCount === 1 ? 'task' : 'tasks'} remaining
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
