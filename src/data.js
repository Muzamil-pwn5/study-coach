export const studyGoals = [
  { id: 'g1', title: 'Finish database systems revision', subject: 'Database Systems', due: 'Friday', priority: 'High', progress: 62, next: 'Normalize the practice schema' },
  { id: 'g2', title: 'Build the image classifier baseline', subject: 'Machine Learning', due: 'Next Tuesday', priority: 'Medium', progress: 38, next: 'Compare two augmentation settings' },
  { id: 'g3', title: 'Read three HCI case studies', subject: 'HCI', due: 'Next week', priority: 'Low', progress: 18, next: 'Annotate the second paper' },
]

export const habits = [
  { id: 'h1', title: 'Morning review', cue: 'Before opening social apps', streak: 6, doneToday: true, color: 'cyan' },
  { id: 'h2', title: 'Phone-free focus block', cue: 'One block after lunch', streak: 3, doneToday: false, color: 'violet' },
  { id: 'h3', title: 'End-of-day reset', cue: 'Write tomorrow’s first action', streak: 9, doneToday: true, color: 'amber' },
]

export const notes = [
  { id: 'n1', title: 'Normalization edge cases', body: 'Recheck partial dependencies before the Friday practice set.', tag: 'Database Systems', updated: 'Today' },
  { id: 'n2', title: 'Classifier experiment ideas', body: 'Test color jitter, random crop, and a frozen backbone baseline.', tag: 'Machine Learning', updated: 'Yesterday' },
  { id: 'n3', title: 'HCI interview prompts', body: 'Ask about workarounds, moments of confusion, and trust signals.', tag: 'HCI', updated: 'Mon' },
]

export const metrics = [
  { label: 'Goal clarity', value: '78%', detail: '3 active study paths' },
  { label: 'Focus logged', value: '145m', detail: 'This week' },
  { label: 'Habit streak', value: '9d', detail: 'Best current streak' },
  { label: 'Notes ready', value: '03', detail: 'With next actions' },
]
