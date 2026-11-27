import type { ProgressEntry, Resolution } from './types'
import { isFutureDate, validateResolutionDates } from './dates'

export function totalProgress(entries: ProgressEntry[]): number {
  return Math.round(entries.reduce((total, entry) => total + entry.value, 0) * 100) / 100
}

export function progressPercent(total: number, target: number): number {
  return target > 0 ? Math.min(100, Math.max(0, (total / target) * 100)) : 0
}

export function isResolutionComplete(resolution: Pick<Resolution, 'target'>, entries: ProgressEntry[]): boolean {
  return totalProgress(entries) >= resolution.target
}

export function validateProgress(value: number, date: string, today?: string): string | undefined {
  if (!Number.isFinite(value) || value <= 0) return 'Progress must be a positive number.'
  if (isFutureDate(date, today)) return 'Progress entries cannot be dated in the future.'
  return undefined
}

export function validateResolution(draft: Pick<Resolution, 'title' | 'target' | 'startDate' | 'deadline'>): string | undefined {
  if (!Number.isFinite(draft.target) || draft.target <= 0) return 'Target must be a positive number.'
  return validateResolutionDates(draft.startDate, draft.deadline)
}
