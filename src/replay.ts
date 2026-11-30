import type { Replay } from './content.ts'

export type ReplayFrame = {
  at: number
  phase: 'running' | 'done'
  started: number
  completed: number
  words: number
}

export function runReplay(replay: Replay) {
  const words = replay.answer.match(/\S+\s*/gu) ?? []
  const frames: ReplayFrame[] = [{ at: 0, phase: 'running', started: 0, completed: 0, words: 0 }]
  let at = 95

  replay.steps.forEach((step, index) => {
    frames.push({ at, phase: 'running', started: index + 1, completed: index, words: 0 })
    at += step.ms
    frames.push({ at, phase: 'running', started: index + 1, completed: index + 1, words: 0 })
    at += 70
  })

  const count = replay.steps.length
  const answerStart = at + 60
  const duration = Math.max(2200, answerStart + words.length * 26)
  const interval = (duration - answerStart) / Math.max(1, words.length)

  words.forEach((_, index) => {
    frames.push({ at: answerStart + interval * index, phase: 'running', started: count, completed: count, words: index + 1 })
  })
  frames.push({ at: duration, phase: 'done', started: count, completed: count, words: words.length })

  return { frames, words, duration }
}

export type AgentProvider = (replay: Replay, signal: AbortSignal) => Promise<Replay>

export const scriptedAgent: AgentProvider = async (replay) => replay
