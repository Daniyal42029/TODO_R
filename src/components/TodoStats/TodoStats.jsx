import './TodoStats.css'

export default function TodoStats({ total, completed, pending }) {
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100)

  return (
    <div className="stats-card">
      <div className="stats-grid">
        <div className="stat-item stat-total">
          <i className="bi bi-list-task stat-icon"></i>
          <span className="stat-value">{total}</span>
          <span className="stat-name">Total Tasks</span>
        </div>
        <div className="stat-item stat-pending">
          <i className="bi bi-hourglass-split stat-icon"></i>
          <span className="stat-value">{pending}</span>
          <span className="stat-name">Pending</span>
        </div>
        <div className="stat-item stat-done">
          <i className="bi bi-check-circle-fill stat-icon"></i>
          <span className="stat-value">{completed}</span>
          <span className="stat-name">Completed</span>
        </div>
      </div>
      <div className="progress-section">
        <div className="progress-header">
          <span className="progress-label">Overall Progress</span>
          <span className="progress-percent">{percent}%</span>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${percent}%` }}
          ></div>
        </div>
      </div>
    </div>
  )
}
