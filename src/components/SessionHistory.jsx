import React from 'react'

export default function SessionHistory({ sessions }) {
  if (sessions.length === 0) {
    return (
      <div className="history">
        <h2 className="history-title">Today's Sessions</h2>
        <p className="history-empty">No sessions yet — start your first focus block!</p>
      </div>
    )
  }

  return (
    <div className="history">
      <h2 className="history-title">
        Today's Sessions
        <span className="history-count">{sessions.length}</span>
      </h2>
      <ul className="history-list" aria-label="Completed focus sessions">
        {[...sessions].reverse().map((s, i) => (
          <li key={i} className="history-item">
            <span className="history-check" aria-hidden="true">✓</span>
            <span className="history-duration">{s.duration} min focus</span>
            <span className="history-time">— {s.completedAt}</span>
          </li>
        ))}
      </ul>
      <div className="history-total">
        {sessions.reduce((acc, s) => acc + s.duration, 0)} min focused today
      </div>
    </div>
  )
}
