import './EmptyState.css'

const messages = {
  all:       { icon: 'bi-clipboard-plus',     title: 'No tasks yet!',         sub: 'Add your first task above to get started.' },
  pending:   { icon: 'bi-hourglass',          title: 'No pending tasks!',     sub: "You're all caught up. Great work!" },
  completed: { icon: 'bi-trophy',             title: 'No completed tasks yet', sub: 'Complete some tasks to see them here.' },
}

export default function EmptyState({ filter }) {
  const { icon, title, sub } = messages[filter] || messages.all
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <i className={`bi ${icon}`}></i>
      </div>
      <h3 className="empty-title">{title}</h3>
      <p className="empty-sub">{sub}</p>
    </div>
  )
}
