# Muzamil AI architecture and design

## Selected design

- Option A: Midnight study cockpit with luminous cyan signals — probability 0.12.
- Option B: Paper-and-pencil revision notebook — probability 0.05.
- Option C: Soft wellness dashboard with warm gradients — probability 0.08.

Chosen: **Midnight study cockpit with luminous cyan signals**.

### Design movement
A focused blend of a night-mode developer console and a calm study timer. Dark surfaces reduce visual noise. Bright signals make goals, habits, and focus state easy to scan.

### Core principles
1. Make one next action more visible than the full workload.
2. Use timers and streaks as gentle feedback, not pressure.
3. Keep agent reasoning short, inspectable, and actionable.
4. Let every meaningful item persist locally after a refresh.

### Color philosophy
Indigo-black surfaces create a quiet working field. Cyan marks active focus and live coach state. Violet marks planning and reflection. Amber marks streaks and recovery. Pink marks personal note activity.

### Layout paradigm
A vertical navigation rail opens into a wide study canvas. The Dashboard is a starting point. Study Map, Focus Room, Habit Lab, and Notes are separate workspaces with direct controls.

### Signature elements
- A cyan timer ring for the 25-minute focus session.
- Goal rows with gradient progress tracks and next-action text.
- Habit cards that change state when today’s action is completed.

### Interaction philosophy
The interface turns planning into small actions. The assistant does not create a large schedule or pretend to know external events. It recommends one move, lets Muzamil decide, and stores the result locally.

### Typography and brand
Space Grotesk provides the study-coach wordmark and headings. DM Sans handles controls. DM Mono carries times, labels, and compact telemetry. Brand personality: focused, encouraging, practical.

## Technical architecture

- Frontend: React + Vite + JSX.
- UI: one semantic stylesheet with responsive dark-theme layout.
- State: browser local storage for goals, focus minutes, habits, and notes.
- Orchestration: `src/agents.js` routes requests to Goal, Focus, Habit, and Notes agents.
- Data: `src/data.js` and `data/sample_data.json` contain synthetic study records.
- Tests: `tests/agents.test.js` covers study planning, focus coaching, and note organization.

## Main views

- Dashboard: greeting, metrics, assistant console, goals, timer, and daily signal.
- Study Map: active goals, progress, priorities, and next actions.
- Focus Room: 25-minute timer, session logging, and focus rules.
- Habit Lab: daily completion state, streaks, and new habit creation.
- Notes: searchable note cards and a capture composer.
