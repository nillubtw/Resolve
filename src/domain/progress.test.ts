import { describe, expect, it } from 'vitest'
import { isFutureDate, isValidDateString, localDateString, validateResolutionDates } from './dates'
import { isResolutionComplete, progressPercent, totalProgress, validateProgress, validateResolution } from './progress'
import type { ProgressEntry, Resolution } from './types'

const resolution = { target: 10 } as Resolution
const entry = (value: number): ProgressEntry => ({ id: String(value), resolutionId: 'r', value, date: '2026-01-01', note: '', createdAt: '', updatedAt: '' })

describe('progress calculations', () => {
  it('totals entries and preserves totals above target while capping the bar', () => {
    expect(totalProgress([entry(4), entry(8)])).toBe(12)
    expect(progressPercent(12, 10)).toBe(100)
  })
  it('handles exact target boundaries', () => {
    expect(isResolutionComplete(resolution, [entry(9), entry(1)])).toBe(true)
    expect(isResolutionComplete(resolution, [entry(9)])).toBe(false)
    expect(progressPercent(9, 10)).toBe(90)
  })
  it('recalculates completion after entry edits and deletions from the supplied entries', () => {
    const entries = [entry(6), entry(5)]
    expect(isResolutionComplete(resolution, entries)).toBe(true)
    entries[0] = entry(4)
    expect(isResolutionComplete(resolution, entries)).toBe(false)
    entries.splice(1, 1)
    expect(totalProgress(entries)).toBe(4)
  })
  it('validates positive targets and date ranges', () => {
    expect(validateResolution({ title: 'Read', target: 0, startDate: '2026-01-01', deadline: '2026-12-31' })).toContain('positive')
    expect(validateResolutionDates('2026-02-01', '2026-01-01')).toContain('on or after')
    expect(validateResolutionDates('invalid', '2026-01-01')).toContain('valid')
  })
  it('rejects future progress and non-positive values', () => {
    expect(validateProgress(1, '2026-11-27', '2026-11-26')).toContain('future')
    expect(validateProgress(0, '2026-11-26', '2026-11-26')).toContain('positive')
    expect(validateProgress(1, '2026-11-26', '2026-11-26')).toBeUndefined()
  })
  it('formats local calendar dates without UTC conversion', () => {
    const local = new Date(2026, 0, 2, 0, 15)
    expect(localDateString(local)).toBe('2026-01-02')
    expect(isValidDateString('2026-02-28')).toBe(true)
    expect(isValidDateString('2026-02-30')).toBe(false)
    expect(isFutureDate('2026-11-27', '2026-11-26')).toBe(true)
  })
})
