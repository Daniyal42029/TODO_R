import './Navbar.css'

export default function Navbar({ totalTasks, completedTasks }) {
  return (
    <nav className="taskflow-navbar">
      <div className="navbar-inner">
        <div className="navbar-brand-group">
          <div className="brand-icon">
            <i className="bi bi-check2-square"></i>
          </div>
          <div>
            <span className="brand-name">TaskFlow</span>
            <span className="brand-tagline">Stay productive</span>
          </div>
        </div>
        <div className="navbar-stats-group">
          <div className="nav-stat">
            <span className="nav-stat-value">{totalTasks}</span>
            <span className="nav-stat-label">Total</span>
          </div>
          <div className="nav-stat-divider"></div>
          <div className="nav-stat">
            <span className="nav-stat-value text-success">{completedTasks}</span>
            <span className="nav-stat-label">Done</span>
          </div>
        </div>
      </div>
    </nav>
  )
}
