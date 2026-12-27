import { habits, notes, studyGoals } from './data.js'

const lower = (value = '') => value.toLowerCase()

export function classifyIntent(text) {
  const value = lower(text)
  if (value.includes('goal') || value.includes('study plan') || value.includes('revision') || value.includes('exam')) return { intent: 'Study goal planning', confidence: 0.94, agents: ['Goal Agent', 'Focus Coach'] }
  if (value.includes('focus') || value.includes('pomodoro') || value.includes('concentrate') || value.includes('deep work')) return { intent: 'Focus coaching', confidence: 0.93, agents: ['Focus Coach', 'Habit Agent'] }
  if (value.includes('habit') || value.includes('streak') || value.includes('routine') || value.includes('discipline')) return { intent: 'Habit review', confidence: 0.91, agents: ['Habit Agent', 'Focus Coach'] }
  if (value.includes('note') || value.includes('organize') || value.includes('idea') || value.includes('summary')) return { intent: 'Note organization', confidence: 0.9, agents: ['Notes Agent', 'Goal Agent'] }
  return { intent: 'Personal study support', confidence: 0.78, agents: ['Goal Agent', 'Notes Agent'] }
}

function goalAgent() {
  const next = studyGoals.slice().sort((a, b) => (a.priority === 'High' ? -1 : 1) - (b.priority === 'High' ? -1 : 1))
  return { name: 'Goal Agent', status: 'Complete', summary: `${studyGoals.length} study goals mapped; ${next[0].title} is the next high-value action.`, data: { goals: studyGoals, nextAction: next[0].next } }
}

function focusAgent() {
  return { name: 'Focus Coach', status: 'Complete', summary: 'A 25-minute focus block is ready with notifications paused and one clear outcome.', data: { recommendedMinutes: 25, outcome: studyGoals[0].next, breakAfter: 5 } }
}

function habitAgent() {
  const open = habits.filter((item) => !item.doneToday)
  return { name: 'Habit Agent', status: 'Complete', summary: `${habits.filter((item) => item.doneToday).length} habits are complete today; ${open.length} needs a small reset.`, data: { habits, recovery: open[0]?.title || 'All habits are on track' } }
}

function notesAgent() {
  return { name: 'Notes Agent', status: 'Complete', summary: `${notes.length} notes scanned and linked to active study goals.`, data: { notes, suggestedLinks: notes.map((note) => ({ note: note.title, next: 'Turn this into one small action.' })) } }
}

export function runAssistant(text) {
  const classification = classifyIntent(text)
  const outputs = []
  for (const agent of classification.agents) {
    if (agent === 'Goal Agent') outputs.push(goalAgent())
    if (agent === 'Focus Coach') outputs.push(focusAgent())
    if (agent === 'Habit Agent') outputs.push(habitAgent())
    if (agent === 'Notes Agent') outputs.push(notesAgent())
  }
  const response = classification.intent === 'Study goal planning'
    ? 'Your highest-leverage move is a 25-minute database revision block. Finish normalization edge cases first, then record the next question you cannot answer.'
    : classification.intent === 'Focus coaching'
      ? 'Start one short focus block instead of reshaping the whole day. Use the classifier baseline as the outcome and take a five-minute break when the timer ends.'
      : classification.intent === 'Habit review'
        ? 'Your morning review and end-of-day reset are carrying the week. Recover the phone-free block with a smaller 15-minute version today.'
        : classification.intent === 'Note organization'
          ? 'I linked your notes to active goals. Convert “Normalization edge cases” into the next study action and leave the other ideas in the parking lot.'
          : 'I connected your current goals, focus capacity, habits, and notes. Pick one next action and protect a short block for it.'
  return { classification, outputs, response, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
}

export const scenarios = [
  { label: 'Map my study goals', prompt: 'Map my study goals for this week and choose the most important next action.' },
  { label: 'Start a focus block', prompt: 'Help me start a focused 25-minute session for my database revision.' },
  { label: 'Review my habits', prompt: 'Review my habits and tell me what is slipping today.' },
  { label: 'Organize my notes', prompt: 'Organize my notes and connect them to the next actions in my study goals.' },
]
