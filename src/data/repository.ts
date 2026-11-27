import { db, createId } from './database'
import type { CheckIn, Habit, ProgressEntry, Resolution, ResolutionDraft } from '../domain/types'
import { isFutureDate, isValidDateString } from '../domain/dates'

const timestamp = () => new Date().toISOString()

export const repository = {
  resolutions: () => db.resolutions.toArray(),
  entries: () => db.entries.toArray(),
  habits: () => db.habits.toArray(),
  checkIns: () => db.checkIns.toArray(),
  async saveResolution(draft: ResolutionDraft, id?: string): Promise<string> {
    if (!draft.title.trim()) throw new Error('Resolution title cannot be blank.')
    const now = timestamp()
    const existing = id ? await db.resolutions.get(id) : undefined
    const record: Resolution = { ...draft, id: id ?? createId(), archived: existing?.archived ?? false, createdAt: existing?.createdAt ?? now, updatedAt: now }
    await db.resolutions.put(record)
    return record.id
  },
  async archiveResolution(id: string, archived: boolean) {
    if (!archived) {
      const [resolution, entries] = await Promise.all([db.resolutions.get(id), db.entries.where('resolutionId').equals(id).toArray()])
      if (resolution && entries.reduce((sum, entry) => sum + entry.value, 0) >= resolution.target) return
    }
    await db.resolutions.update(id, { archived, updatedAt: timestamp() })
  },
  async deleteResolution(id: string) {
    await db.transaction('rw', db.resolutions, db.entries, db.habits, async () => {
      await db.entries.where('resolutionId').equals(id).delete()
      await db.habits.where('resolutionId').equals(id).modify({ resolutionId: undefined, updatedAt: timestamp() })
      await db.resolutions.delete(id)
    })
  },
  async saveEntry(entry: Omit<ProgressEntry, 'id' | 'createdAt' | 'updatedAt'>, id?: string) {
    if (!Number.isFinite(entry.value) || entry.value <= 0) throw new Error('Progress must be positive.')
    if (!isValidDateString(entry.date) || isFutureDate(entry.date)) throw new Error('Enter a valid progress date that is not in the future.')
    const now = timestamp()
    const existing = id ? await db.entries.get(id) : undefined
    const record: ProgressEntry = { ...entry, id: id ?? createId(), createdAt: existing?.createdAt ?? now, updatedAt: now }
    await db.entries.put(record)
    return record.id
  },
  async deleteEntry(id: string) { await db.entries.delete(id) },
  async saveHabit(draft: Pick<Habit, 'title' | 'description' | 'resolutionId'>, id?: string) {
    const now = timestamp()
    const existing = id ? await db.habits.get(id) : undefined
    const record: Habit = { ...draft, id: id ?? createId(), archived: existing?.archived ?? false, createdAt: existing?.createdAt ?? now, updatedAt: now }
    await db.habits.put(record)
    return record.id
  },
  async archiveHabit(id: string, archived: boolean) { await db.habits.update(id, { archived, updatedAt: timestamp() }) },
  async deleteHabit(id: string) {
    await db.transaction('rw', db.habits, db.checkIns, async () => {
      await db.checkIns.where('habitId').equals(id).delete()
      await db.habits.delete(id)
    })
  },
  async setCheckIn(habitId: string, date: string, checked: boolean) {
    if (checked) {
      if (!isValidDateString(date) || isFutureDate(date)) throw new Error('Check-ins need a valid date that is not in the future.')
      const record: CheckIn = { id: createId(), habitId, date, createdAt: timestamp() }
      await db.checkIns.put(record)
    } else {
      await db.checkIns.where('[habitId+date]').equals([habitId, date]).delete()
    }
  },
}
