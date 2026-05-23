import { useState, useEffect, useRef, useCallback } from 'react'
import { loadHistory, saveSession } from '../utils/storage.js'
import { formatCompletedAt } from '../utils/time.js'

export function usePomodoro() {
  const [focusDuration, setFocusDuration] = useState(25)
  const [breakDuration, setBreakDuration] = useState(5)
  const [mode, setMode] = useState('focus') // 'focus' | 'break'
  const [isRunning, setIsRunning] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(25 * 60)
  const [sessions, setSessions] = useState(() => loadHistory())

  const endTimeRef = useRef(null)
  const intervalRef = useRef(null)

  // Sync secondsLeft when durations change and timer is not running
  useEffect(() => {
    if (!isRunning) {
      setSecondsLeft(mode === 'focus' ? focusDuration * 60 : breakDuration * 60)
    }
  }, [focusDuration, breakDuration, mode])

  const playSound = useCallback(() => {
    try {
      const audio = new Audio('/bell.mp3')
      audio.play().catch(() => {
        // fallback: Web Audio API beep
        const ctx = new (window.AudioContext || window.webkitAudioContext)()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.frequency.value = 880
        osc.type = 'sine'
        gain.gain.setValueAtTime(0.6, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2)
        osc.start(ctx.currentTime)
        osc.stop(ctx.currentTime + 1.2)
      })
    } catch {
      // silent fail
    }
  }, [])

  const handleComplete = useCallback(() => {
    clearInterval(intervalRef.current)
    setIsRunning(false)
    playSound()

    if (mode === 'focus') {
      const newSession = {
        duration: focusDuration,
        completedAt: formatCompletedAt(),
      }
      const updated = saveSession(newSession)
      setSessions(updated)
      // Switch to break
      setMode('break')
      setSecondsLeft(breakDuration * 60)
    } else {
      // Switch back to focus
      setMode('focus')
      setSecondsLeft(focusDuration * 60)
    }
  }, [mode, focusDuration, breakDuration, playSound])

  // Main interval tick using target end timestamp for accuracy
  useEffect(() => {
    if (!isRunning) {
      clearInterval(intervalRef.current)
      return
    }

    intervalRef.current = setInterval(() => {
      const remaining = Math.round((endTimeRef.current - Date.now()) / 1000)
      if (remaining <= 0) {
        setSecondsLeft(0)
        handleComplete()
      } else {
        setSecondsLeft(remaining)
      }
    }, 500)

    return () => clearInterval(intervalRef.current)
  }, [isRunning, handleComplete])

  const start = useCallback(() => {
    endTimeRef.current = Date.now() + secondsLeft * 1000
    setIsRunning(true)
  }, [secondsLeft])

  const pause = useCallback(() => {
    setIsRunning(false)
    clearInterval(intervalRef.current)
  }, [])

  const resume = useCallback(() => {
    endTimeRef.current = Date.now() + secondsLeft * 1000
    setIsRunning(true)
  }, [secondsLeft])

  const reset = useCallback(() => {
    clearInterval(intervalRef.current)
    setIsRunning(false)
    const s = mode === 'focus' ? focusDuration * 60 : breakDuration * 60
    setSecondsLeft(s)
  }, [mode, focusDuration, breakDuration])

  const updateFocusDuration = useCallback((val) => {
    const n = Math.max(1, Math.min(99, Number(val)))
    setFocusDuration(n)
    if (!isRunning && mode === 'focus') setSecondsLeft(n * 60)
  }, [isRunning, mode])

  const updateBreakDuration = useCallback((val) => {
    const n = Math.max(1, Math.min(99, Number(val)))
    setBreakDuration(n)
    if (!isRunning && mode === 'break') setSecondsLeft(n * 60)
  }, [isRunning, mode])

  const totalSeconds = mode === 'focus' ? focusDuration * 60 : breakDuration * 60
  const progress = totalSeconds > 0 ? (totalSeconds - secondsLeft) / totalSeconds : 0

  return {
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
  }
}
