import { useState } from 'react'
import './TodoCard.css'

const priorityConfig = {
  high:   { label: 'High',   cls: 'priority-high',   icon: 'bi-arrow-up-circle-fill' },
  medium: { label: 'Medium', cls: 'priority-medium', icon: 'bi-dash-circle-fill' },
  low:    { label: 'Low',    cls: 'priority-low',    icon: 'bi-arrow-down-circle-fill' },
}

export default function TodoCard({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleEditSave = () => {
    const trimmed = editText.trim()
    if (!trimmed) return
    onEdit(todo.id, trimmed)
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleEditSave()
    if (e.key === 'Escape') { setEditText(todo.text); setIsEditing(false) }
  }

  const p = priorityConfig[todo.priority] || priorityConfig.medium

  return (
    <div className={`todo-card ${todo.completed ? 'completed' : ''}`}>
      <div className="card-left">
        <button
          className={`check-btn ${todo.completed ? 'checked' : ''}`}
          onClick={() => onToggle(todo.id)}
          title={todo.completed ? 'Mark pending' : 'Mark complete'}
        >
          {todo.completed
            ? <i className="bi bi-check-circle-fill"></i>
            : <i className="bi bi-circle"></i>
          }
        </button>
      </div>

      <div className="card-body">
        {isEditing ? (
          <input
            className="edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            maxLength={120}
          />
        ) : (
          <p className={`card-text ${todo.completed ? 'strikethrough' : ''}`}>
            {todo.text}
          </p>
        )}
        <div className="card-meta">
          <span className={`priority-badge ${p.cls}`}>
            <i className={`bi ${p.icon} me-1`}></i>
            {p.label}
          </span>
          <span className="card-date">
            <i className="bi bi-calendar3 me-1"></i>
            {new Date(todo.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        </div>
      </div>

      <div className="card-actions">
        {isEditing ? (
          <>
            <button className="action-btn save-btn" onClick={handleEditSave} title="Save">
              <i className="bi bi-check-lg"></i>
            </button>
            <button className="action-btn cancel-btn" onClick={() => { setEditText(todo.text); setIsEditing(false) }} title="Cancel">
              <i className="bi bi-x-lg"></i>
            </button>
          </>
        ) : (
          <>
            {!todo.completed && (
              <button className="action-btn edit-btn" onClick={() => setIsEditing(true)} title="Edit">
                <i className="bi bi-pencil"></i>
              </button>
            )}
            <button className="action-btn delete-btn" onClick={() => onDelete(todo.id)} title="Delete">
              <i className="bi bi-trash3"></i>
            </button>
          </>
        )}
      </div>
    </div>
  )
}
