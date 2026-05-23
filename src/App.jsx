import React from 'react'
import { usePomodoro } from './hooks/usePomodoro.js'
import Timer from './components/Timer.jsx'
import Controls from './components/Controls.jsx'
import Settings from './components/Settings.jsx'
import SessionHistory from './components/SessionHistory.jsx'

export default function App() {
  const {
    mode,
    isRunning,
    secondsLeft,
    sessions,
    focusDuration,
    breakDuration,
    progress,
    start,
    pause,
    resume,
    reset,
    updateFocusDuration,
    updateBreakDuration,
  } = usePomodoro()

  const totalSeconds = mode === 'focus' ? focusDuration * 60 : breakDuration * 60

  return (
    <div className={`app ${mode}`}>
      {/* Ambient background blobs */}
      <div className="bg-blob blob-1" aria-hidden="true" />
      <div className="bg-blob blob-2" aria-hidden="true" />
      <div className="bg-blob blob-3" aria-hidden="true" />

      <main className="container">
        <header className="app-header">
          <h1 className="app-title">Pomodoro</h1>
          <div className={`mode-badge ${mode}`}>
            {mode === 'focus' ? '🔥 Focus' : '🌿 Break'}
          </div>
        </header>

        <Timer
          secondsLeft={secondsLeft}
          mode={mode}
          isRunning={isRunning}
          progress={progress}
        />

        <Controls
          isRunning={isRunning}
          secondsLeft={secondsLeft}
          totalSeconds={totalSeconds}
          onStart={start}
          onPause={pause}
          onResume={resume}
          onReset={reset}
        />

        <Settings
          focusDuration={focusDuration}
          breakDuration={breakDuration}
          onFocusChange={updateFocusDuration}
          onBreakChange={updateBreakDuration}
          isRunning={isRunning}
        />

        <SessionHistory sessions={sessions} />
      </main>
    </div>
  )
}
