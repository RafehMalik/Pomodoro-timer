# ANSWERS

## 1. How to run

```bash
npm install
npm run dev
# open http://localhost:5173
```

## 2. Stack & design choices

**Stack:** React 18 (JSX) + Vite + plain CSS. No TypeScript, no UI library.

**Timer accuracy:** Instead of naive `setInterval` decrementing a counter, I store a target end timestamp (`Date.now() + secondsLeft * 1000`) and recalculate remaining time on each tick. This prevents drift after tab switching or system sleep.

**Visual design:** Warm amber/rust for Focus mode, cool sage/teal for Break mode. Animated ambient blobs in the background shift with the mode transition. A circular SVG progress ring gives at-a-glance session progress. Large mono-spaced digits keep the time readable from a distance.

**Separation of concerns:** All logic lives in `usePomodoro.js`. Components are pure display — they receive props and fire callbacks, nothing else.

## 3. Responsive & accessibility

- Works from 360px mobile to 1440px desktop.
- Controls stack naturally with flexbox `wrap`.
- All interactive elements have `aria-label` attributes.
- Timer has `role="timer"` and an `aria-label` describing remaining time.
- Visible `:focus-visible` rings on all buttons and inputs.
- Touch targets are minimum 48px tall.

## 4. AI usage

Used Claude to brainstorm the timestamp-based timer approach and the CSS variable theming strategy. The initial suggestion for settings used `<input type="range">` sliders, but I replaced them with stepper buttons + number inputs for better mobile usability and more precise control.

## 5. Honest gap

The bell sound falls back to a Web Audio API beep when `bell.mp3` is missing. With more time I'd add a proper bundled sound file, multiple selectable tones, and a smoother cross-fade animation between focus and break modes rather than an instant color switch.
