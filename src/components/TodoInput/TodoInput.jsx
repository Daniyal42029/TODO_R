import { useState } from 'react'
import './TodoInput.css'

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('medium')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed, priority)
    setText('')
    setPriority('medium')
  }

  return (
    <div className="input-card">
      <h2 className="input-heading">
        <i className="bi bi-plus-circle-fill me-2"></i>
        Add New Task
      </h2>
      <form onSubmit={handleSubmit} className="input-form">
        <div className="input-row">
          <input
            type="text"
            className="task-input"
            placeholder="What needs to be done today?"
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={120}
          />
          <button type="submit" className="add-btn" disabled={!text.trim()}>
            <i className="bi bi-plus-lg me-1"></i>
            Add
          </button>
        </div>
        <div className="priority-row">
          <span className="priority-label">Priority:</span>
          {['low', 'medium', 'high'].map((p) => (
            <button
              key={p}
              type="button"
              className={`priority-chip priority-${p} ${priority === p ? 'active' : ''}`}
              onClick={() => setPriority(p)}
            >
              <i className={`bi bi-circle-fill me-1`}></i>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </form>
    </div>
  )
}
