import type { Cry } from './cry'

// Data lives in this browser until Firestore is set up. Everything that has to
// change for that is in this file.

export interface Preferences {
  /** Offer the "Teary eyes" level. */
  logTearyEyes: boolean
  /** Explain the "+" button when a finished form is not saved. */
  showSaveHint: boolean
}

const DEFAULT_PREFERENCES: Preferences = { logTearyEyes: true, showSaveHint: true }

const storageKey = (uid: string, name: string) => `whycry.${uid}.${name}`

function read<T>(uid: string, name: string): T | null {
  const stored = localStorage.getItem(storageKey(uid, name))
  return stored === null ? null : (JSON.parse(stored) as T)
}

function write(uid: string, name: string, value: unknown) {
  localStorage.setItem(storageKey(uid, name), JSON.stringify(value))
}

export function getCries(uid: string): Cry[] {
  return read<Cry[]>(uid, 'cries') ?? []
}

export function addCry(uid: string, cry: Omit<Cry, 'id'>) {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`
  write(uid, 'cries', [...getCries(uid), { ...cry, id }])
}

export function getPreferences(uid: string): Preferences {
  return { ...DEFAULT_PREFERENCES, ...read<Partial<Preferences>>(uid, 'preferences') }
}

export function updatePreferences(uid: string, changes: Partial<Preferences>) {
  write(uid, 'preferences', { ...getPreferences(uid), ...changes })
}
