import test from 'node:test'
import assert from 'node:assert/strict'
import { classifyIntent, runAssistant } from '../src/agents.js'

test('routes study planning to goal and focus agents', () => {
  const result = classifyIntent('Map my study goals and build a revision plan')
  assert.equal(result.intent, 'Study goal planning')
  assert.ok(result.agents.includes('Goal Agent'))
  assert.ok(result.agents.includes('Focus Coach'))
})

test('routes a focus request to coaching and habit support', () => {
  const result = runAssistant('Start a focused 25-minute session and help me keep the habit')
  const names = result.outputs.map((item) => item.name)
  assert.equal(result.classification.intent, 'Focus coaching')
  assert.ok(names.includes('Focus Coach'))
  assert.ok(names.includes('Habit Agent'))
  assert.match(result.response, /focus block/i)
})

test('organizes notes into actionable study support', () => {
  const result = runAssistant('Organize my notes and connect them to next actions')
  assert.equal(result.classification.intent, 'Note organization')
  assert.ok(result.outputs.some((item) => item.name === 'Notes Agent'))
})
