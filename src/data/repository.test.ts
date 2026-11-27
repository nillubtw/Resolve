import 'fake-indexeddb/auto'
import { afterEach, describe, expect, it } from 'vitest'
import { db } from './database'
import { repository } from './repository'

afterEach(async () => { await db.delete(); await db.open() })

describe('repository persistence rules', () => {
  it('persists entry changes as records whose totals can be recalculated', async () => {
    const id = await repository.saveResolution({ title: 'Read', description: '', category: '', target: 3, unit: 'books', startDate: '2026-01-01', deadline: '2026-12-31' })
    const entryId = await repository.saveEntry({ resolutionId: id, value: 2, date: '2026-01-02', note: '' })
    expect((await repository.entries()).reduce((sum, e) => sum + e.value, 0)).toBe(2)
    await repository.saveEntry({ resolutionId: id, value: 1, date: '2026-01-03', note: '' }, entryId)
    expect((await repository.entries()).reduce((sum, e) => sum + e.value, 0)).toBe(1)
    await repository.deleteEntry(entryId)
    expect(await repository.entries()).toHaveLength(0)
  })
  it('enforces one check-in for a habit on a calendar date and allows undo', async () => {
    const habitId = await repository.saveHabit({ title: 'Read', description: '' })
    await repository.setCheckIn(habitId, '2026-11-26', true)
    await expect(repository.setCheckIn(habitId, '2026-11-26', true)).rejects.toThrow()
    expect(await repository.checkIns()).toHaveLength(1)
    await repository.setCheckIn(habitId, '2026-11-26', false)
    expect(await repository.checkIns()).toHaveLength(0)
  })
  it('deleting a resolution removes entries and unlinks, but keeps, habits', async () => {
    const resolutionId = await repository.saveResolution({ title: 'Run', description: '', category: '', target: 10, unit: 'km', startDate: '2026-01-01', deadline: '2026-12-31' })
    await repository.saveEntry({ resolutionId, value: 2, date: '2026-01-02', note: '' })
    const habitId = await repository.saveHabit({ title: 'Walk', description: '', resolutionId })
    await repository.deleteResolution(resolutionId)
    expect(await repository.entries()).toHaveLength(0)
    const habit = await db.habits.get(habitId)
    expect(habit?.title).toBe('Walk')
    expect(habit?.resolutionId).toBeUndefined()
  })
})
