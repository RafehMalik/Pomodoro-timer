import React from 'react'

export default function Settings({ focusDuration, breakDuration, onFocusChange, onBreakChange, isRunning }) {
  return (
    <div className="settings" role="group" aria-label="Timer settings">
      <div className="setting-item">
        <label htmlFor="focus-input" className="setting-label">Focus</label>
        <div className="setting-input-group">
          <button
            className="stepper-btn"
            onClick={() => onFocusChange(focusDuration - 1)}
            disabled={isRunning || focusDuration <= 1}
            aria-label="Decrease focus duration"
          >−</button>
          <input
            id="focus-input"
            type="number"
            className="setting-input"
            value={focusDuration}
            min={1}
            max={99}
            onChange={e => onFocusChange(e.target.value)}
            disabled={isRunning}
            aria-label="Focus duration in minutes"
          />
          <button
            className="stepper-btn"
            onClick={() => onFocusChange(focusDuration + 1)}
            disabled={isRunning || focusDuration >= 99}
            aria-label="Increase focus duration"
          >+</button>
        </div>
        <span className="setting-unit">min</span>
      </div>

      <div className="settings-divider" aria-hidden="true" />

      <div className="setting-item">
        <label htmlFor="break-input" className="setting-label">Break</label>
        <div className="setting-input-group">
          <button
            className="stepper-btn"
            onClick={() => onBreakChange(breakDuration - 1)}
            disabled={isRunning || breakDuration <= 1}
            aria-label="Decrease break duration"
          >−</button>
          <input
            id="break-input"
            type="number"
            className="setting-input"
            value={breakDuration}
            min={1}
            max={99}
            onChange={e => onBreakChange(e.target.value)}
            disabled={isRunning}
            aria-label="Break duration in minutes"
          />
          <button
            className="stepper-btn"
            onClick={() => onBreakChange(breakDuration + 1)}
            disabled={isRunning || breakDuration >= 99}
            aria-label="Increase break duration"
          >+</button>
        </div>
        <span className="setting-unit">min</span>
      </div>
    </div>
  )
}
