# Muzamil AI product requirements

## Purpose
Muzamil AI is a personal study coach for students. It coordinates specialized agents around study goals, focus sessions, habit recovery, and note organization.

## Product experience
- The product is branded Muzamil AI throughout the interface.
- The interface uses a dark indigo workspace with cyan, violet, amber, and pink signals.
- The dashboard shows a local-time greeting addressed to Muzamil.
- The first screen centers on study goals and one-click coaching scenarios.
- Muzamil can add and remove study goals with a subject and due window.
- Muzamil can run a real 25-minute focus timer and log sessions to browser storage.
- Muzamil can mark habits complete for today and add new habits.
- Muzamil can capture, search, and remove study notes.
- Browser storage preserves goals, focus minutes, habits, and notes after refresh.

## Agent capabilities
- Goal Agent maps active study goals and chooses the next action.
- Focus Coach recommends a small focus block and a clear outcome.
- Habit Agent reviews streaks and identifies one habit to recover.
- Notes Agent links notes to current study goals and turns ideas into actions.
- The orchestration layer returns confidence, participating agents, summaries, and evidence.

## Assignment alignment
The application remains a multi-agent intelligent assistant with a model-ready orchestration contract, inspectable synthetic data, a working interface, and a notebook/report package. Its practical scenarios are study-goal planning, focus coaching, habit review, and note organization.

## Privacy and limits
The prototype uses synthetic sample data and browser-local storage. It does not connect to private accounts, send messages, or modify external calendars. Future integrations require explicit authorization and approval gates.
