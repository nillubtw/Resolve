import Dexie, { type Table } from 'dexie'
import type { CheckIn, Habit, ProgressEntry, Resolution } from '../domain/types'

export class ResolveDatabase extends Dexie {
  resolutions!: Table<Resolution, string>
  entries!: Table<ProgressEntry, string>
  habits!: Table<Habit, string>
  checkIns!: Table<CheckIn, string>

  constructor() {
    super('resolve-database')
    this.version(1).stores({
      resolutions: 'id, archived, deadline',
      entries: 'id, resolutionId, date',
      habits: 'id, archived, resolutionId',
      checkIns: 'id, &[habitId+date], habitId, date',
    })
  }
}

export const db = new ResolveDatabase()

export function createId(): string {
  return crypto.randomUUID()
}
