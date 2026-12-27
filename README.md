# Muzamil AI — Study focus and habit coach

Muzamil AI is a distinct multi-agent personal assistant for students. Instead of email and calendar coordination, it helps Muzamil turn study goals into focus blocks, recover slipping habits, and connect notes to next actions.

## Run locally

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal. The default development port is `3010`. For a production build and logic tests:

```bash
npm run build
npm test
```

## What the agents do

- **Goal Agent:** maps active study goals and selects the highest-value next action.
- **Focus Coach:** recommends a focused 25-minute block and a clear outcome.
- **Habit Agent:** reviews today’s habits and identifies a small recovery step.
- **Notes Agent:** connects notes to current study goals and suggests actions.

Use the Dashboard quick actions to see each route. You can also type a request into the Muzamil AI coach console.

## Working features

- Add and remove study goals.
- Run and pause a real 25-minute focus timer.
- Log completed focus sessions.
- Mark habits complete for today and add new habits.
- Search, add, and remove notes.
- Persist goals, focus minutes, habits, and notes with browser local storage.
- Responsive dark-indigo interface with cyan and violet interaction signals.

## Project structure

- `src/App.jsx` — dashboard, Study Map, Focus Room, Habit Lab, and Notes views.
- `src/agents.js` — intent classifier and multi-agent orchestration.
- `src/data.js` — synthetic study goals, habits, notes, and metrics.
- `tests/agents.test.js` — tests for the distinct Muzamil workflow.
- `architecture.md` — design and technical architecture.
- `requirements.md` — product requirements and assignment alignment.

## Privacy and limits

This prototype uses synthetic data and browser-local storage. It does not connect to private accounts or external calendars, and it does not claim to send or modify anything outside the browser.
