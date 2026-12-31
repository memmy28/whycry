import type { Cry } from './cry'
import type { Preferences } from './storage'

// Used by the dev user while Firebase is not configured, and to import what was
// saved in this browser before the data moved to Firestore.

const storageKey = (uid: string, name: string) => `whycry.${uid}.${name}`

function read<T>(uid: string, name: string): T | null {
  const stored = localStorage.getItem(storageKey(uid, name))
  return stored === null ? null : (JSON.parse(stored) as T)
}

function write(uid: string, name: string, value: unknown) {
  localStorage.setItem(storageKey(uid, name), JSON.stringify(value))
}

export const readLocalCries = (uid: string) => read<Cry[]>(uid, 'cries') ?? []
export const writeLocalCries = (uid: string, cries: Cry[]) => write(uid, 'cries', cries)

export const readLocalPreferences = (uid: string) =>
  read<Partial<Preferences>>(uid, 'preferences') ?? {}
export const writeLocalPreferences = (uid: string, preferences: Partial<Preferences>) =>
  write(uid, 'preferences', preferences)

export const isImported = (uid: string) => read<boolean>(uid, 'imported') ?? false
export const markImported = (uid: string) => write(uid, 'imported', true)
