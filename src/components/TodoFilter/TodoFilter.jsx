import './TodoFilter.css'

const filters = [
  { key: 'all',       label: 'All Tasks',  icon: 'bi-grid-fill' },
  { key: 'pending',   label: 'Pending',    icon: 'bi-hourglass-split' },
  { key: 'completed', label: 'Completed',  icon: 'bi-check-circle-fill' },
]

export default function TodoFilter({ active, onChange, counts, onClearCompleted }) {
  return (
    <div className="filter-bar">
      <div className="filter-tabs">
        {filters.map(({ key, label, icon }) => (
          <button
            key={key}
            className={`filter-tab ${active === key ? 'active' : ''}`}
            onClick={() => onChange(key)}
          >
            <i className={`bi ${icon} me-1`}></i>
            {label}
            <span className="filter-count">{counts[key]}</span>
          </button>
        ))}
      </div>
      {counts.completed > 0 && (
        <button className="clear-btn" onClick={onClearCompleted}>
          <i className="bi bi-trash3 me-1"></i>
          Clear Done
        </button>
      )}
    </div>
  )
}
