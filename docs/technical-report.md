# Muzamil AI — Study Coach
## Intelligent multi-agent study assistant

**Deep Learning Assignment 02 · Technical report**  
**Project:** Muzamil AI — Study Coach  
**Repository:** To be connected to the owner’s `Muzamil-pwn5` repository  
**Interface:** React and Vite  
**Reference implementation:** Python  
**Data policy:** Synthetic assignment data and user-created browser data only

---

## Abstract

Muzamil AI is a browser-based study coach that coordinates specialist agents for study goals, focus sessions, habits, and note organization. A natural-language request is classified, routed to the relevant agents, and returned with an explainable coaching result. The product is intentionally different from Rafay AI. It does not use email triage, inbox management, calendar planning, meetings, or faculty-workflow features.

The package includes a working multi-view website, a dependency-light Python implementation, a reproducible notebook experiment, synthetic study data, architecture diagrams, screenshots, tests, and this report. The prototype stores user changes in browser local storage and does not connect to private accounts.

## 1. Problem and objectives

Students often have goals, revision notes, focus problems, and inconsistent study habits at the same time. A useful assistant should turn a vague study request into one practical next action.

Muzamil AI has five objectives:

1. Classify natural-language study requests into goal, focus, habit, or note intents.
2. Route each intent to one or more specialist agents.
3. Suggest a small action that can be completed and logged.
4. Keep agent reasoning visible through an agent trace.
5. Preserve user control by keeping all prototype state local to the browser.

## 2. User-facing system

The website opens with a local-time greeting addressed to Muzamil. The dashboard shows focus minutes, active goals, habit streaks, and note count. The interface uses a dark-indigo study-cockpit theme with cyan, violet, amber, and pink signals.

The navigation contains Dashboard, Study map, Focus room, Habit lab, and Notes. Study map supports adding and removing goals. Focus room provides a real 25-minute timer with pause, reset, and session logging. Habit lab supports daily completion toggles, streak changes, and habit creation. Notes supports search, creation, and deletion.

The browser stores goals, habits, notes, and logged focus minutes under Muzamil-specific local-storage keys. Refreshing the page keeps these user-created records in the same browser.

## 3. System architecture

The React interface sends a request to an intent classifier and orchestrator. The orchestrator selects Goal Agent, Focus Coach, Habit Agent, or Notes Agent. Each agent returns a structured result with a name, status, summary, and evidence payload. The response is shown in the agent console.

![Muzamil AI system architecture](rendered/architecture.png)

*Figure 1. Study-goal, focus, habit, and notes architecture.*

The Python reference implementation follows the same contract. It can run without external services and prints JSON for a single request or an interactive session.

## 4. Multi-agent workflow

The workflow begins with a natural-language study request. The classifier identifies the strongest intent and selects the agents needed for that request. The final response recommends a small study action. The user then decides whether to add a goal, start a focus session, update a habit, or save a note.

![Muzamil AI multi-agent workflow](rendered/workflow.png)

*Figure 2. Intent routing and local study-action workflow.*

| Agent | Responsibility | Example output |
|---|---|---|
| Goal Agent | Reviews active goals and chooses the next priority | Nearest goal and next action |
| Focus Coach | Creates a distraction-light study block | 25-minute focus session |
| Habit Agent | Reviews streaks and suggests recovery | Ten-minute minimum session |
| Notes Agent | Indexes and links study notes | Matching revision note |

## 5. Deep-learning and model component

The notebook provides an educational machine-learning baseline for intent classification. Short study instructions are converted into TF-IDF vectors. A logistic-regression classifier learns labels for goals, focus, habits, and notes.

The notebook also demonstrates note retrieval with cosine similarity. A new revision query is compared with stored study notes, and the closest records are returned as supporting context.

The current baseline is intentionally lightweight and inspectable. A production version could use Transformer embeddings and a larger labeled dataset. The web application would still consume the same intent, confidence, and evidence fields.

## 6. Data and privacy

The repository uses synthetic goals, habits, notes, and metrics in `data/sample_data.json`. User-created records are stored in browser local storage for the prototype.

The system does not include private credentials or external account connectors. It does not send messages, change calendars, or perform other external side effects. Users can delete the records they create through the interface.

## 7. Evaluation

The included evidence combines automated frontend tests, build checks, and manual browser scenarios.

| Measure | Result | Interpretation |
|---|---:|---|
| Agent-routing tests | 3/3 | Goal, focus, and notes routing pass |
| Production build | Passed | Vite build completes successfully |
| Browser scenarios | 4/4 | Goal, focus, habit, and notes flows demonstrated |
| Timer behavior | 25 minutes | Focus room starts at the required session length |
| Persistence check | Passed | Local goals, habits, notes, and focus minutes survive refresh |

The notebook provides the model experiment. The JavaScript tests verify the application routing contract. These results describe the prototype and should be rerun after changes.

## 8. Demonstration evidence

![Dashboard](screenshots/home-dashboard.png)

*Figure 3. Muzamil AI dashboard with study metrics and agent console.*

![Focus room](screenshots/focus-room.png)

*Figure 4. Focus room with the 25-minute study timer.*

![Habit lab](screenshots/habit-lab.png)

*Figure 5. Habit lab with streaks, completion states, and habit creation.*

The complete demonstration sequence is documented in `docs/demo-script.md`. It covers study goal planning, focus logging, habit review, and note organization.

## 9. Limitations and failure cases

The prototype uses a small synthetic dataset and a keyword-based browser classifier. Ambiguous requests can be routed to general study support. The timer is a browser feature and does not provide notifications when the tab is closed. Local storage is not a shared or encrypted database.

A production implementation should add a larger held-out dataset, confidence calibration, user accounts, encrypted persistence, sync controls, and a clear deletion policy. It should also ask a clarifying question when the intent confidence is low.

## 10. Reproduction instructions

Install and run the frontend:

```bash
npm install
npm run dev
```

Run the Python reference implementation:

```bash
python3 python/muzamil_ai_agents.py \
  --request "Plan my exam goals and create a focused revision block" \
  --data data/sample_data.json
```

Run the interactive Python mode:

```bash
python3 python/muzamil_ai_agents.py
```

Run the frontend tests and production build:

```bash
npm test
npm run build
```

The notebook uses the packages listed in `python/requirements.txt`:

```bash
pip install -r python/requirements.txt
jupyter notebook notebooks/deep_learning_experiment.ipynb
```

## 11. Repository contents

- `src/` — React interface, agent orchestration, styles, and study data.
- `python/muzamil_ai_agents.py` — inspectable Python study-coach implementation.
- `notebooks/deep_learning_experiment.ipynb` — study-intent classification and note retrieval experiment.
- `data/sample_data.json` — synthetic goals, habits, and notes.
- `docs/rendered/` — architecture and workflow images.
- `docs/screenshots/` — dashboard, focus room, and habit lab evidence.
- `docs/demo-script.md` — step-by-step demonstration procedure.
- `docs/submission-checklist.md` — assignment requirement mapping.
- `docs/technical-report.pdf` — PDF version of this report.

## Conclusion

Muzamil AI demonstrates a working multi-agent study assistant with goal planning, timed focus sessions, habit tracking, and note organization. Its agent roles, visual language, storage keys, and user workflow are distinct from Rafay AI. The package separates interface, routing, specialist agents, model evidence, and local state so the prototype can be tested and extended.
