import React, { useEffect, useMemo, useState } from 'react'
import { Activity, ArrowRight, BookOpen, Brain, Check, CheckCircle2, ChevronRight, Clock3, Flame, LayoutDashboard, ListChecks, Moon, NotebookPen, Pause, Play, Plus, Search, Sparkles, Target, Timer, Trash2, Trophy, Zap } from 'lucide-react'
import { habits as habitSeed, metrics, notes as noteSeed, studyGoals as goalSeed } from './data.js'
import { runAssistant, scenarios } from './agents.js'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'goals', label: 'Study map', icon: Target },
  { id: 'focus', label: 'Focus room', icon: Timer },
  { id: 'habits', label: 'Habit lab', icon: Flame },
  { id: 'notes', label: 'Notes', icon: NotebookPen },
]

function useStoredList(key, initialValue) {
  const [items, setItems] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key)
      return saved ? JSON.parse(saved) : initialValue
    } catch { return initialValue }
  })
  useEffect(() => {
    try { window.localStorage.setItem(key, JSON.stringify(items)) } catch { /* local-only enhancement */ }
  }, [key, items])
  return [items, setItems]
}

function useStoredValue(key, initialValue) {
  const [value, setValue] = useState(() => {
    try { const saved = window.localStorage.getItem(key); return saved ? JSON.parse(saved) : initialValue } catch { return initialValue }
  })
  useEffect(() => { try { window.localStorage.setItem(key, JSON.stringify(value)) } catch { /* local-only enhancement */ } }, [key, value])
  return [value, setValue]
}

function Pill({ children, tone = 'neutral' }) { return <span className={`pill pill-${tone}`}>{children}</span> }
function SectionHeading({ eyebrow, title, detail, action }) { return <div className="section-heading"><div><div className="eyebrow">{eyebrow}</div><h2>{title}</h2>{detail && <p>{detail}</p>}</div>{action}</div> }
function Metric({ value, label, detail, tone = 'cyan' }) { return <div className="metric"><div className={`metric-value ${tone}`}>{value}</div><div className="metric-label">{label}</div><div className="metric-detail">{detail}</div></div> }
function timeLabel(date) { return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
function greeting(hour) { if (hour < 12) return 'Good morning'; if (hour < 18) return 'Good afternoon'; return 'Good evening' }

function AgentConsole({ onRun, lastRun }) {
  const [input, setInput] = useState('')
  const submit = (value = input) => { if (!value.trim()) return; onRun(value); setInput('') }
  return <section className="console card"><div className="console-head"><div><div className="eyebrow"><span className="live-dot"></span> MUZAMIL AI</div><h2>What are you working through?</h2><p>Turn a vague study problem into one small, doable move.</p></div><div className="console-icon"><Brain size={22} /></div></div><div className="input-wrap"><Search size={17} /><input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && submit()} placeholder="Ask about goals, focus, habits, or notes" /><button className="primary-btn" onClick={() => submit()}><Sparkles size={15} /> Ask coach</button></div><div className="quick-actions">{scenarios.map((item) => <button className="quick-btn" key={item.label} onClick={() => submit(item.prompt)}>{item.label}<ArrowRight size={13} /></button>)}</div>{lastRun && <div className="run-result"><div className="run-result-header"><div><Pill tone="cyan">{lastRun.classification.intent}</Pill><span className="confidence">{Math.round(lastRun.classification.confidence * 100)}% match</span></div><span className="timestamp">{lastRun.timestamp}</span></div><p>{lastRun.response}</p><div className="trace">{lastRun.outputs.map((item) => <span key={item.name} className="trace-chip"><Check size={12} /> {item.name.replace(' Agent', '')}</span>)}</div></div>}</section>
}

function FocusTimer({ onLog, compact = false }) {
  const [seconds, setSeconds] = useState(25 * 60)
  const [running, setRunning] = useState(false)
  useEffect(() => { if (!running) return undefined; const timer = setInterval(() => setSeconds((value) => value > 0 ? value - 1 : 0), 1000); return () => clearInterval(timer) }, [running])
  useEffect(() => { if (seconds === 0) setRunning(false) }, [seconds])
  const minutes = String(Math.floor(seconds / 60)).padStart(2, '0')
  const secs = String(seconds % 60).padStart(2, '0')
  const reset = () => { setRunning(false); setSeconds(25 * 60) }
  const log = () => { onLog(25); reset() }
  return <div className={`focus-timer ${compact ? 'compact' : ''}`}><div className="timer-ring"><div><span>{minutes}:{secs}</span><small>{running ? 'in session' : 'ready to focus'}</small></div></div><div className="timer-actions"><button className="primary-btn" onClick={() => setRunning(!running)}>{running ? <><Pause size={15} /> Pause</> : <><Play size={15} /> Start 25 min</>}</button><button className="ghost-btn" onClick={log}><CheckCircle2 size={15} /> Log session</button><button className="icon-btn" onClick={reset} aria-label="Reset timer"><Moon size={15} /></button></div></div>
}

function GoalRow({ goal, onRemove }) { return <div className="goal-row"><div className={`goal-icon goal-${goal.priority.toLowerCase()}`}><BookOpen size={16} /></div><div className="goal-copy"><div className="goal-meta"><strong>{goal.title}</strong><Pill tone={goal.priority === 'High' ? 'rose' : goal.priority === 'Medium' ? 'violet' : 'neutral'}>{goal.priority}</Pill></div><span>{goal.subject} · due {goal.due}</span><div className="progress-track"><i style={{ width: `${goal.progress}%` }}></i></div><small>{goal.progress}% complete · Next: {goal.next}</small></div><button className="icon-btn" onClick={() => onRemove(goal.id)} aria-label={`Remove ${goal.title}`}><Trash2 size={14} /></button></div> }

function Dashboard({ now, goals, habits, notes, focusMinutes, setGoals, onRun, lastRun, onLogFocus, onNavigate }) {
  const [newGoal, setNewGoal] = useState({ title: '', subject: '', due: 'This week' })
  const saveGoal = () => { if (!newGoal.title.trim()) return; setGoals([{ id: `goal-${Date.now()}`, title: newGoal.title.trim(), subject: newGoal.subject.trim() || 'Personal study', due: newGoal.due, priority: 'Medium', progress: 0, next: 'Choose the first small action' }, ...goals]); setNewGoal({ title: '', subject: '', due: 'This week' }) }
  return <><div className="hero"><div><div className="eyebrow">{now.toLocaleDateString('en-PK', { weekday: 'long', day: 'numeric', month: 'long' }).toUpperCase()}</div><h1>{greeting(now.getHours())}, <em>Muzamil.</em></h1><p className="hero-subtitle">A calmer way to move one study goal forward.</p></div><div className="hero-side"><div className="hero-time">{timeLabel(now)}</div><div className="hero-zone">LOCAL STUDY TIME</div><div className="system-health"><span className="live-dot"></span>Coach ready</div></div></div><div className="metrics-grid">{metrics.map((item, index) => <Metric key={item.label} value={index === 0 ? `${Math.min(99, 65 + goals.length * 4)}%` : index === 1 ? `${focusMinutes}m` : index === 2 ? `${Math.max(...habits.map((habit) => habit.streak))}d` : String(notes.length).padStart(2, '0')} label={item.label} detail={index === 0 ? `${goals.length} active study paths` : index === 1 ? 'Logged in this workspace' : index === 2 ? 'Best current streak' : 'With next actions'} tone={['cyan', 'violet', 'amber', 'pink'][index]} />)}</div><AgentConsole onRun={onRun} lastRun={lastRun} /><div className="dashboard-grid"><section className="card goal-panel"><SectionHeading eyebrow="STUDY MAP" title="Your next moves" detail="Goals stay visible, small, and actionable." action={<button className="ghost-btn" onClick={() => onNavigate('goals')}>Open map <ChevronRight size={14} /></button>} /><div className="goal-list">{goals.slice(0, 3).map((goal) => <GoalRow key={goal.id} goal={goal} onRemove={(id) => setGoals(goals.filter((item) => item.id !== id))} />)}</div><div className="goal-form"><input value={newGoal.title} onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })} onKeyDown={(e) => e.key === 'Enter' && saveGoal()} placeholder="Add a study goal" /><input value={newGoal.subject} onChange={(e) => setNewGoal({ ...newGoal, subject: e.target.value })} placeholder="Subject" /><button className="primary-btn" onClick={saveGoal}><Plus size={15} /> Add goal</button></div></section><section className="card focus-panel"><SectionHeading eyebrow="FOCUS ROOM" title="Start clean" detail={`${focusMinutes} minutes logged in this workspace.`} action={<Pill tone="violet"><Zap size={12} /> 25 min</Pill>} /><FocusTimer onLog={onLogFocus} compact /><div className="focus-link"><button className="ghost-btn" onClick={() => onNavigate('focus')}>Open focus room <ArrowRight size={14} /></button></div></section></div><section className="card today-panel"><SectionHeading eyebrow="TODAY'S SIGNAL" title="Keep the day light" action={<Pill tone="cyan"><Activity size={12} /> Live pattern</Pill>} /><div className="signal-grid"><div><span className="signal-number">01</span><strong>Do the next visible action</strong><p>{goals[0]?.next || 'Add a study goal to create a next action.'}</p></div><div><span className="signal-number">02</span><strong>Protect one short block</strong><p>{habits.find((habit) => !habit.doneToday)?.title || 'Your habits are on track today.'}</p></div><div><span className="signal-number">03</span><strong>Close with a reset</strong><p>{notes[0]?.title || 'Capture one note before you stop.'}</p></div></div></section></>
}

function GoalsView({ goals, setGoals }) { return <><SectionHeading eyebrow="STUDY MAP" title="Make progress visible" detail="A simple map for subjects, deadlines, and next actions." action={<Pill tone="cyan"><Target size={13} /> {goals.length} active</Pill>} /><div className="wide-card card"><div className="goal-list expanded">{goals.map((goal) => <GoalRow key={goal.id} goal={goal} onRemove={(id) => setGoals(goals.filter((item) => item.id !== id))} />)}</div></div><div className="insight-grid"><div className="insight-card"><Trophy size={18} /><strong>Highest return</strong><p>Finish the next action on your highest-priority goal before adding another project.</p></div><div className="insight-card"><ListChecks size={18} /><strong>Good constraint</strong><p>Keep no more than three active goals. Parking-lot ideas can wait in Notes.</p></div></div></> }

function FocusView({ focusMinutes, onLog }) { return <><SectionHeading eyebrow="FOCUS ROOM" title="One block. One outcome." detail="Use the timer as a start line, not a test of willpower." action={<Pill tone="violet"><Timer size={13} /> {focusMinutes} min logged</Pill>} /><div className="focus-layout"><section className="card focus-stage"><div className="stage-label"><span className="pulse-dot"></span> QUIET MODE</div><FocusTimer onLog={onLog} /><div className="stage-note"><strong>Suggested outcome</strong><span>Normalize the practice schema and write down one question.</span></div></section><section className="card focus-rules"><SectionHeading eyebrow="SESSION RULES" title="Make starting easy" /><div className="rule-row"><span>01</span><div><strong>Choose one outcome</strong><p>Write it before the timer starts.</p></div></div><div className="rule-row"><span>02</span><div><strong>Remove one distraction</strong><p>Phone away or notifications paused.</p></div></div><div className="rule-row"><span>03</span><div><strong>Leave a trail</strong><p>Log the next question when you finish.</p></div></div></section></div></> }

function HabitsView({ habits, setHabits }) { const [habitTitle, setHabitTitle] = useState(''); const toggle = (id) => setHabits(habits.map((habit) => habit.id === id ? { ...habit, doneToday: !habit.doneToday, streak: habit.doneToday ? Math.max(0, habit.streak - 1) : habit.streak + 1 } : habit)); const addHabit = () => { if (!habitTitle.trim()) return; setHabits([...habits, { id: `habit-${Date.now()}`, title: habitTitle.trim(), cue: 'Choose a clear cue', streak: 0, doneToday: false, color: 'cyan' }]); setHabitTitle('') }; return <><SectionHeading eyebrow="HABIT LAB" title="Design the repeatable version" detail="Mark what happened today. No guilt score, just useful feedback." action={<Pill tone="amber"><Flame size={13} /> {habits.filter((habit) => habit.doneToday).length} done today</Pill>} /><div className="habit-grid">{habits.map((habit) => <button className={`habit-card ${habit.doneToday ? 'done' : ''}`} key={habit.id} onClick={() => toggle(habit.id)}><div className={`habit-orb ${habit.color}`}><Flame size={20} /></div><div><strong>{habit.title}</strong><span>{habit.cue}</span></div><div className="habit-streak"><b>{habit.streak}</b><small>day streak</small></div><div className="habit-check">{habit.doneToday ? <Check size={16} /> : null}</div></button>)}</div><div className="habit-add card"><div><div className="eyebrow">ADD A SMALL REPEAT</div><h3>What would make tomorrow easier?</h3></div><input value={habitTitle} onChange={(e) => setHabitTitle(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addHabit()} placeholder="e.g. Review flashcards for 10 minutes" /><button className="primary-btn" onClick={addHabit}><Plus size={15} /> Add habit</button></div></> }

function NotesView({ notes, setNotes }) { const [query, setQuery] = useState(''); const [draft, setDraft] = useState({ title: '', body: '', tag: '' }); const filtered = useMemo(() => notes.filter((note) => `${note.title} ${note.body} ${note.tag}`.toLowerCase().includes(query.toLowerCase())), [notes, query]); const addNote = () => { if (!draft.title.trim() || !draft.body.trim()) return; setNotes([{ id: `note-${Date.now()}`, ...draft, tag: draft.tag || 'Inbox', updated: 'Just now' }, ...notes]); setDraft({ title: '', body: '', tag: '' }) }; return <><SectionHeading eyebrow="NOTES" title="Keep ideas connected" detail="Notes become useful when they point to a next action." action={<div className="search-box"><Search size={14} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search notes" /></div>} /><div className="notes-layout"><section className="notes-list">{filtered.map((note) => <article className="note-card card" key={note.id}><div className="note-top"><Pill tone="cyan">{note.tag}</Pill><button className="icon-btn" onClick={() => setNotes(notes.filter((item) => item.id !== note.id))} aria-label={`Remove ${note.title}`}><Trash2 size={14} /></button></div><h3>{note.title}</h3><p>{note.body}</p><small>{note.updated}</small></article>)}</section><section className="card note-composer"><SectionHeading eyebrow="CAPTURE" title="Write it down" /><input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="Note title" /><input value={draft.tag} onChange={(e) => setDraft({ ...draft, tag: e.target.value })} placeholder="Subject tag" /><textarea value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} placeholder="What should Muzamil AI remember?" rows="5" /><button className="primary-btn" onClick={addNote}><NotebookPen size={15} /> Save note</button></section></div></> }

export default function App() {
  const [view, setView] = useState('dashboard')
  const [lastRun, setLastRun] = useState(null)
  const [now, setNow] = useState(new Date())
  const [goals, setGoals] = useStoredList('muzamil-study-goals', goalSeed)
  const [habits, setHabits] = useStoredList('muzamil-habits', habitSeed)
  const [notes, setNotes] = useStoredList('muzamil-notes', noteSeed)
  const [focusMinutes, setFocusMinutes] = useStoredValue('muzamil-focus-minutes', 145)
  useEffect(() => { const timer = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(timer) }, [])
  const current = navItems.find((item) => item.id === view) || navItems[0]
  const run = (text) => { setLastRun(runAssistant(text)); setView('dashboard') }
  const logFocus = (minutes) => setFocusMinutes(focusMinutes + minutes)
  const View = view === 'dashboard'
    ? <Dashboard now={now} goals={goals} habits={habits} notes={notes} focusMinutes={focusMinutes} setGoals={setGoals} onRun={run} lastRun={lastRun} onLogFocus={logFocus} onNavigate={setView} />
    : view === 'goals' ? <GoalsView goals={goals} setGoals={setGoals} />
      : view === 'focus' ? <FocusView focusMinutes={focusMinutes} onLog={logFocus} />
        : view === 'habits' ? <HabitsView habits={habits} setHabits={setHabits} />
          : <NotesView notes={notes} setNotes={setNotes} />
  return <div className="app-shell"><aside className="sidebar"><div className="brand"><div className="brand-mark"><span></span><span></span><span></span></div><div><strong>Muzamil<span>AI</span></strong><small>STUDY COACH</small></div></div><nav>{navItems.map((item) => { const Icon = item.icon; return <button key={item.id} className={view === item.id ? 'active' : ''} onClick={() => setView(item.id)}><Icon size={16} /><span>{item.label}</span>{item.id === 'goals' && <b>{goals.length}</b>}</button> })}</nav><div className="sidebar-footer"><div className="privacy"><Zap size={14} /><span>Local-first workspace</span></div><div className="profile"><div className="profile-avatar">M</div><div><strong>Muzamil</strong><span>Study mode</span></div></div></div></aside><main className="main"><header className="topbar"><div className="breadcrumbs"><span>Muzamil AI</span><ChevronRight size={13} /><strong>{current.label}</strong></div><div className="top-actions"><div className="status"><span className="live-dot"></span> Coaching</div><button className="avatar top-avatar">M</button></div></header><div className="content"><div className="view-keyline"><div className="view-kicker"><span className="signal-line"></span> {current.label.toUpperCase()}</div><span className="updated">{timeLabel(now)}</span></div>{View}</div><footer><span>Muzamil AI</span><span><Zap size={12} /> Private study workspace</span></footer></main></div>
}
