const STORAGE_KEY = 'pomodoro_history'

export function getTodayString() {
  return new Date().toISOString().split('T')[0]
}

export function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const data = JSON.parse(raw)
    if (data.date !== getTodayString()) {
      clearHistory()
      return []
    }
    return data.sessions || []
  } catch {
    return []
  }
}

export function saveSession(session) {
  try {
    const existing = loadHistory()
    const updated = {
      date: getTodayString(),
      sessions: [...existing, session],
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    return updated.sessions
  } catch {
    return []
  }
}

export function clearHistory() {
  localStorage.removeItem(STORAGE_KEY)
}
