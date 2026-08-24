import { useState, useEffect } from 'react'
import Navbar      from './components/Navbar/Navbar'
import TodoInput   from './components/TodoInput/TodoInput'
import TodoStats   from './components/TodoStats/TodoStats'
import TodoFilter  from './components/TodoFilter/TodoFilter'
import TodoCard    from './components/TodoCard/TodoCard'
import EmptyState  from './components/EmptyState/EmptyState'
import './App.css'

const STORAGE_KEY = 'taskflow_todos'

function loadTodos() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

export default function App() {
  const [todos, setTodos]   = useState(loadTodos)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const addTodo = (text, priority) => {
    setTodos(prev => [
      {
        id: Date.now(),
        text,
        priority,
        completed: false,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ])
  }

  const toggleTodo = (id) =>
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))

  const deleteTodo = (id) =>
    setTodos(prev => prev.filter(t => t.id !== id))

  const editTodo = (id, text) =>
    setTodos(prev => prev.map(t => t.id === id ? { ...t, text } : t))

  const clearCompleted = () =>
    setTodos(prev => prev.filter(t => !t.completed))

  const completed = todos.filter(t => t.completed).length
  const pending   = todos.length - completed

  const counts = { all: todos.length, pending, completed }

  const filtered = todos.filter(t => {
    if (filter === 'pending')   return !t.completed
    if (filter === 'completed') return  t.completed
    return true
  })

  return (
    <div className="app-wrapper">
      <Navbar totalTasks={todos.length} completedTasks={completed} />
      <div className="app-container">
        <TodoInput onAdd={addTodo} />
        {todos.length > 0 && (
          <TodoStats total={todos.length} completed={completed} pending={pending} />
        )}
        {todos.length > 0 && (
          <TodoFilter
            active={filter}
            onChange={setFilter}
            counts={counts}
            onClearCompleted={clearCompleted}
          />
        )}
        <div className="todo-list">
          {filtered.length === 0
            ? <EmptyState filter={filter} />
            : filtered.map(todo => (
                <TodoCard
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                />
              ))
          }
        </div>
      </div>
    </div>
  )
}
