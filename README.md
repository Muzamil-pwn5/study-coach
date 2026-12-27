# Muzamil AI — Study Coach

Muzamil AI is a student-focused multi-agent personal assistant for Deep Learning Assignment 02. It turns study requests into goals, focus blocks, habit actions, and organized notes. Its theme and workflow are intentionally different from Rafay AI’s faculty email and calendar assistant.

**Repository:** https://github.com/Muzamil-pwn5/study-coach  
**Preview:** https://3010-ie6mv80e1123mpzyonelh-c7c7781f.us5.manus.computer/

## Run locally

```bash
npm install
npm run dev
```

The Vite development server uses port `3010`.

```bash
npm test
npm run build
```

## Agents

- **Goal Agent:** maps active study goals and selects the highest-value next action.
- **Focus Coach:** recommends and logs a focused 25-minute study block.
- **Habit Agent:** reviews streaks and identifies a small recovery step.
- **Notes Agent:** connects revision notes to current study goals.

## Working features

- Add and remove study goals.
- Run, pause, reset, and log a real 25-minute focus timer.
- Mark habits complete and add new habits.
- Search, add, and remove notes.
- Persist goals, focus minutes, habits, and notes with browser local storage.
- View an explainable agent trace for each request.
- Use a responsive dark-indigo interface with cyan, violet, amber, and pink signals.

## Project structure

- `src/App.jsx` — Dashboard, Study Map, Focus Room, Habit Lab, and Notes.
- `src/agents.js` — intent classifier and multi-agent orchestration.
- `src/data.js` — synthetic goals, habits, notes, and metrics.
- `python/muzamil_ai_agents.py` — Python reference implementation.
- `notebooks/deep_learning_experiment.ipynb` — TF-IDF classification and note retrieval experiment.
- `data/sample_data.json` — synthetic study dataset.
- `docs/` — diagrams, screenshots, demo script, checklist, and technical report.
- `tests/agents.test.js` — automated routing tests.

## Assignment submission

The professional report is available in `docs/technical-report.pdf` and `docs/technical-report.docx`. The complete submission archive is `Muzamil_AI_Assignment02_Submission.zip` when generated from the project root.

## Privacy and limits

This prototype uses synthetic data and browser-local storage. It does not connect to private accounts, external calendars, or email services. It does not send messages or perform external side effects.
