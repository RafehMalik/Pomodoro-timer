import React from 'react'
import { formatTime } from '../utils/time.js'

const RADIUS = 120
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function Timer({ secondsLeft, mode, isRunning, progress }) {
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress)
  const isPaused = !isRunning && secondsLeft > 0

  return (
    <div className={`timer-wrapper ${mode} ${isPaused ? 'paused' : ''} ${isRunning ? 'running' : ''}`}>
      <div className="timer-ring-container" aria-hidden="true">
        <svg className="ring-svg" viewBox="0 0 280 280" fill="none">
          {/* track */}
          <circle
            cx="140" cy="140" r={RADIUS}
            strokeWidth="6"
            className="ring-track"
          />
          {/* progress */}
          <circle
            cx="140" cy="140" r={RADIUS}
            strokeWidth="6"
            className="ring-progress"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform="rotate(-90 140 140)"
            style={{ transition: 'stroke-dashoffset 0.6s ease' }}
          />
        </svg>

        <div className="timer-inner">
          <div
            className="timer-digits"
            role="timer"
            aria-label={`${formatTime(secondsLeft)} remaining in ${mode} session`}
            aria-live="off"
          >
            {formatTime(secondsLeft)}
          </div>
          <div className="timer-mode-label">
            {isPaused ? 'paused' : mode === 'focus' ? 'focus' : 'break'}
          </div>
        </div>
      </div>

      {isRunning && <div className="pulse-ring" aria-hidden="true" />}
    </div>
  )
}
