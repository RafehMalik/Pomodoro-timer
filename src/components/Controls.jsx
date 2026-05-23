import React from 'react'

export default function Controls({ isRunning, secondsLeft, totalSeconds, onStart, onPause, onResume, onReset }) {
  const isIdle = !isRunning && secondsLeft === totalSeconds
  const isPaused = !isRunning && secondsLeft < totalSeconds && secondsLeft > 0

  return (
    <div className="controls" role="group" aria-label="Timer controls">
      {isIdle && (
        <button
          className="btn btn-primary"
          onClick={onStart}
          aria-label="Start timer"
        >
          <span className="btn-icon">▶</span>
          Start
        </button>
      )}

      {isRunning && (
        <button
          className="btn btn-secondary"
          onClick={onPause}
          aria-label="Pause timer"
        >
          <span className="btn-icon">⏸</span>
          Pause
        </button>
      )}

      {isPaused && (
        <button
          className="btn btn-primary"
          onClick={onResume}
          aria-label="Resume timer"
        >
          <span className="btn-icon">▶</span>
          Resume
        </button>
      )}

      {!isIdle && (
        <button
          className="btn btn-ghost"
          onClick={onReset}
          aria-label="Reset timer"
        >
          <span className="btn-icon">↺</span>
          Reset
        </button>
      )}
    </div>
  )
}
