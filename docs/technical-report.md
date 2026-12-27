# Muzamil AI
## Study Coach — Deep Learning Assignment 02

**Student project:** Muzamil Abbas  
**GitHub:** https://github.com/Muzamil-pwn5/study-coach  
**Application:** React + Vite  
**Reference implementation:** Python  
**Submission date:** 28 December 2026

> **Project identity:** Muzamil AI is a study-focused multi-agent assistant. It is intentionally different from Rafay AI. Its core workflow is built around goals, focus sessions, habits, and notes rather than email, inbox, meetings, or calendar planning.

---

## Executive summary

Muzamil AI turns a student’s natural-language study request into a small, explainable action. A request is classified, routed to specialist agents, and displayed with an agent trace. The user can then create a goal, start a 25-minute focus block, update a habit, or organize a note.

The prototype demonstrates a complete web application, four cooperating agents, browser-local persistence, a Python reference implementation, a deep-learning baseline notebook, synthetic data, rendered diagrams, test evidence, and a professional report. It does not use private credentials or claim access to external accounts.

### What is different in this version

| Rafay AI | Muzamil AI |
|---|---|
| Faculty productivity assistant | Student study coach |
| Email, Inbox, Planner, meetings | Study Map, Focus Room, Habit Lab, Notes |
| Calendar and academic coordination | Focus-time logging and habit recovery |
| Approval-gated external-workflow concepts | Local, user-controlled study actions |
| Light professional command center | Dark-indigo study cockpit with cyan and violet signals |

---

## 1. Assignment interpretation

The assignment asks for an intelligent personal assistant that understands instructions, coordinates specialized agents, uses memory and planning, demonstrates a deep-learning component, and provides reproducible submission artifacts.

Muzamil AI applies those requirements to a student study domain. The assistant does not pretend to connect to Gmail or Google Calendar. Instead, it demonstrates the same agent-based principles with study goals, focus history, habit state, and revision notes.

### Requirement coverage

| Assignment area | Muzamil AI implementation | Evidence |
|---|---|---|
| Natural-language interaction | Keyword-based intent classifier with confidence and agent routing | `src/agents.js`, `python/muzamil_ai_agents.py` |
| Context and memory | Browser-local goals, habits, notes, and focus minutes | `src/App.jsx`, local-storage keys, `data/sample_data.json` |
| Specialized agents | Goal Agent, Focus Coach, Habit Agent, Notes Agent | `src/agents.js`, agent console |
| Planning and orchestration | Multi-agent routing selects one or more agents for each request | `src/agents.js`, `docs/workflow.mmd` |
| Deep-learning component | TF-IDF intent classifier and cosine-similarity note retrieval baseline | `notebooks/deep_learning_experiment.ipynb` |
| Dataset or sample information | Synthetic study goals, habits, and notes | `data/sample_data.json` |
| Architecture documentation | System architecture and workflow diagrams | `docs/architecture.mmd`, `docs/rendered/` |
| Evaluation | Automated routing tests, build check, manual scenario checks | `tests/agents.test.js`, Section 7 |
| Working demonstration | Dashboard, Study Map, Focus Room, Habit Lab, Notes | `docs/screenshots/`, `docs/demo-script.md` |
| Technical report | This report in Markdown, PDF, and Word formats | `docs/technical-report.*` |
| Installation instructions | npm and Python reproduction commands | `README.md`, Section 9 |

The email, academic-faculty, and calendar examples in the assignment are represented by a different student-centered domain so the friend’s system remains functionally distinct from Rafay AI. The submission documents this design choice instead of claiming unsupported external integrations.

---

## 2. Product design

### 2.1 User flow

1. Muzamil opens the dashboard and sees current study metrics.
2. He chooses a quick action or enters a natural-language request.
3. The classifier identifies the strongest study intent.
4. The orchestrator selects the relevant specialist agents.
5. The agent console shows the route and response evidence.
6. Muzamil performs or logs the suggested action.
7. Browser-local state updates the dashboard and remains available after refresh.

### 2.2 Main views

- **Dashboard:** local-time greeting, study metrics, quick actions, and agent trace.
- **Study Map:** add, inspect, and remove study goals.
- **Focus Room:** run, pause, reset, and log a 25-minute focus session.
- **Habit Lab:** mark habits complete, update streaks, and add a habit.
- **Notes:** search, add, and remove revision notes.

### 2.3 Visual system

The interface uses a dark-indigo base with cyan, violet, amber, and pink accents. Cards, compact labels, status pills, and animated controls create a study-cockpit layout. This replaces Rafay AI’s lighter faculty command-center pattern.

---

## 3. Multi-agent architecture

The interface sends a user request to the intent classifier and orchestrator. The orchestrator chooses the relevant specialist agents. Each agent returns a structured result with a name, status, summary, and evidence payload.

![Muzamil AI system architecture](rendered/architecture.png)

*Figure 1. Muzamil AI system architecture.*

### Agent responsibilities

| Agent | Input | Output |
|---|---|---|
| Goal Agent | Active goals and a planning request | Priority goal and next action |
| Focus Coach | Focus request or goal context | 25-minute study block and session rule |
| Habit Agent | Habit state and streaks | Recovery step or consistency suggestion |
| Notes Agent | Search query and study notes | Matching note and goal-link suggestion |

The Python implementation mirrors this interface. Its `AgentResult` object makes every response inspectable and easy to test.

---

## 4. Workflow and contextual memory

The workflow starts with a natural-language request. Intent scores determine the route. Some requests activate two agents because study planning often needs both a goal decision and a focus recommendation.

![Muzamil AI multi-agent workflow](rendered/workflow.png)

*Figure 2. Intent routing and local study-action workflow.*

The browser acts as the prototype memory layer. These keys store only the student’s local study state:

- `muzamil-study-goals`
- `muzamil-habits`
- `muzamil-notes`
- `muzamil-focus-minutes`

No private account data is sent to a server. A user can remove goals, habits, and notes from the interface.

---

## 5. Deep-learning component

The notebook demonstrates an educational supervised-learning baseline. Study requests are converted into TF-IDF vectors. Logistic regression predicts one of four labels: `goals`, `focus`, `habits`, or `notes`.

The second experiment uses cosine similarity for note retrieval. Stored revision notes are vectorized, then compared with a new query. The highest-scoring notes are returned as contextual evidence for the Notes Agent.

This design demonstrates the model contract without hiding the decision process behind an external API. A production system could replace TF-IDF with Transformer embeddings while keeping the same agent interfaces.

### Model pipeline

```text
User request
    ↓
Text normalization
    ↓
TF-IDF vectorization
    ↓
Logistic-regression intent classifier
    ↓
Confidence + selected agents
    ↓
Structured coaching response
```

### Why this baseline was selected

- It is reproducible with common Python libraries.
- It makes feature extraction and classification visible.
- It works with a small educational dataset.
- It can be replaced later without changing the UI or agent contract.

The report does not present the small illustrative dataset as production-grade evidence. The notebook and tests are included so the work can be rerun and extended.

---

## 6. Data, privacy, and safety

The project uses synthetic goals, habits, notes, and metrics. User-created data stays in browser local storage. The prototype contains no credentials and has no Gmail, Google Calendar, or external notification connector.

The system does not report an external action as completed. It does not send messages, modify calendars, or upload user study data. Ambiguous requests fall back to general study support and can be clarified by the user.

---

## 7. Evaluation and test evidence

### Automated evidence

| Check | Result |
|---|---:|
| Agent-routing tests | 3/3 passed |
| Production build | Passed |
| Python request smoke test | Passed |
| ZIP integrity check | Passed |
| Browser scenario coverage | 4/4 demonstrated |

The automated tests cover study planning, focus coaching, and note organization. The build check confirms that the production bundle can be generated.

### Manual scenarios

1. **Study goal planning:** route to Goal Agent and Focus Coach, then add a goal.
2. **Focus coaching:** open Focus Room, start and pause the timer, and log a session.
3. **Habit review:** toggle a habit and add a recovery habit.
4. **Note organization:** search, add, and remove a revision note.

### Screenshots

![Dashboard](screenshots/home-dashboard.png)

*Figure 3. Dashboard with study metrics and agent console.*

![Focus Room](screenshots/focus-room.png)

*Figure 4. Focus Room with the 25-minute timer and session controls.*

![Habit Lab](screenshots/habit-lab.png)

*Figure 5. Habit Lab with streaks, completion state, and habit creation.*

The full click-by-click demonstration is in `docs/demo-script.md`.

---

## 8. Limitations and failure cases

The browser classifier uses a small keyword vocabulary. It can misclassify an ambiguous request. The notebook dataset is illustrative and should be expanded before measuring production accuracy. Browser local storage is not a shared database and does not provide encrypted synchronization.

The timer runs in the browser and is not a background notification service. The current product intentionally excludes external email and calendar integrations. These limits are documented so the prototype does not claim capabilities it does not implement.

A production extension would add a larger labeled dataset, calibrated confidence thresholds, Transformer embeddings, authenticated storage, deletion controls, and optional authorized connectors.

---

## 9. Reproduction instructions

### Frontend

```bash
npm install
npm run dev
```

The development server uses port `3010`.

### Tests and production build

```bash
npm test
npm run build
```

### Python reference implementation

```bash
python3 python/muzamil_ai_agents.py \
  --request "Plan my exam goals and create a focused revision block" \
  --data data/sample_data.json
```

### Notebook

```bash
pip install -r python/requirements.txt
jupyter notebook notebooks/deep_learning_experiment.ipynb
```

### Repository

The complete project is available at:

`https://github.com/Muzamil-pwn5/study-coach`

---

## 10. Submission package contents

- `src/` — React application, agent routing, study data, and styles.
- `python/muzamil_ai_agents.py` — Python multi-agent reference implementation.
- `notebooks/deep_learning_experiment.ipynb` — model and retrieval experiment.
- `data/sample_data.json` — synthetic dataset.
- `docs/architecture.mmd` and `docs/rendered/architecture.png` — system architecture.
- `docs/workflow.mmd` and `docs/rendered/workflow.png` — multi-agent workflow.
- `docs/screenshots/` — working-interface evidence.
- `docs/demo-script.md` — demonstration procedure.
- `docs/submission-checklist.md` — assignment mapping.
- `README.md` — installation and execution instructions.
- `docs/technical-report.pdf` — formatted report.
- `docs/technical-report.docx` — Word report.

## Conclusion

Muzamil AI is a complete, inspectable study assistant prototype. It applies multi-agent orchestration, contextual browser memory, a reproducible machine-learning baseline, and a practical web interface to a student workflow. Its design, theme, agent responsibilities, and core functions are distinct from Rafay AI while preserving the assignment’s central requirement: coordinated intelligent assistance supported by a documented model component and reproducible evidence.
