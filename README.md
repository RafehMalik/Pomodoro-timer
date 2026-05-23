# Pomodoro Timer

A polished, accessible Pomodoro timer built with React + Vite.

## Features

- ⏱ Accurate countdown timer (timestamp-based, no drift)
- 🔥 Focus mode & 🌿 Break mode with automatic transitions
- ⏸ Start / Pause / Resume / Reset controls
- 🔔 Audible sound on session completion
- 📅 Daily session history persisted in localStorage (auto-clears at midnight)
- ⚙️ Configurable focus & break durations
- ♿ Keyboard accessible, ARIA labels, visible focus rings
- 📱 Fully responsive (360px mobile → 1440px desktop)

## Run Locally

```bash
npm install
npm run dev
```

Then open: http://localhost:5173

## Build

```bash
npm run build
```

## Stack

- React 18 (JSX, no TypeScript)
- Vite 5
- Plain CSS (no framework)

## Project Structure

```
src/
  components/
    Timer.jsx          — circular ring + countdown display
    Controls.jsx       — Start / Pause / Resume / Reset
    Settings.jsx       — focus & break duration inputs
    SessionHistory.jsx — today's completed sessions
  hooks/
    usePomodoro.js     — all timer logic
  utils/
    storage.js         — localStorage helpers
    time.js            — formatting utilities
  App.jsx
  main.jsx
  styles.css
```
