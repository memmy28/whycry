import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  writeBatch,
  type Firestore,
} from 'firebase/firestore'
import { DEV_USER_UID } from '../auth/AuthContext'
import { db } from '../firebase'
import type { Cry } from './cry'
import type { EvaluationSection } from './evaluationSections'
import {
  isImported,
  markImported,
  readLocalCries,
  readLocalPreferences,
  writeLocalCries,
  writeLocalPreferences,
} from './localStorage'
import { DEFAULT_THEME } from '../themes'
import { DEFAULT_START_HOURS, type StartHours, type TimeFormat } from './times'

// Firestore layout, see also firestore.rules:
//   users/{uid}               { preferences }
//   users/{uid}/cries/{id}    a cry without its id

export interface Preferences {
  /** Offer the "Teary eyes" level. */
  logTearyEyes: boolean
  /** Explain the "+" button when a finished form is not saved. */
  showSaveHint: boolean
  /** Labels added in the settings. Labels that are only used in cries are not listed. */
  reasonLabels: string[]
  timeFormat: TimeFormat
  startHours: StartHours
  /** Name of one of the themes in themes.ts. */
  theme: string
  /** Sections that are left out of the evaluations page. */
  hiddenEvaluations: EvaluationSection[]
  /** The name in shared files, empty if there is none. */
  displayName: string
}

const DEFAULT_PREFERENCES: Preferences = {
  logTearyEyes: true,
  showSaveHint: true,
  reasonLabels: [],
  timeFormat: '24h',
  startHours: DEFAULT_START_HOURS,
  theme: DEFAULT_THEME.name,
  hiddenEvaluations: [],
  displayName: '',
}

/** How long to wait for the server before a save counts as queued, e.g. when offline. */
const SAVE_TIMEOUT_MS = 3000

const userDoc = (db: Firestore, uid: string) => doc(db, 'users', uid)
const criesCollection = (db: Firestore, uid: string) => collection(db, 'users', uid, 'cries')

interface UserDataListener {
  onCries: (cries: Cry[]) => void
  onPreferences: (preferences: Preferences) => void
  onError: (error: Error) => void
}

const localListeners = new Set<() => void>()
const notifyLocalListeners = () => localListeners.forEach((notify) => notify())

/** Reports the user's data now and after every change. Returns a function to stop. */
export function subscribeToUserData(
  uid: string,
  { onCries, onPreferences, onError }: UserDataListener,
) {
  if (!db) {
    const notify = () => {
      onCries(readLocalCries(uid))
      onPreferences({ ...DEFAULT_PREFERENCES, ...readLocalPreferences(uid) })
    }
    notify()
    localListeners.add(notify)
    return () => {
      localListeners.delete(notify)
    }
  }

  const unsubscribeCries = onSnapshot(
    query(criesCollection(db, uid), orderBy('date', 'desc')),
    ({ docs }) => onCries(docs.map((cry) => ({ ...cry.data(), id: cry.id }) as Cry)),
    onError,
  )
  const unsubscribePreferences = onSnapshot(
    userDoc(db, uid),
    (user) => onPreferences({ ...DEFAULT_PREFERENCES, ...user.data()?.preferences }),
    onError,
  )
  return () => {
    unsubscribeCries()
    unsubscribePreferences()
  }
}

/**
 * Rejects if the server refuses the change. Without a connection, Firestore keeps the
 * change on this device and sends it later, so this resolves after a short wait.
 */
async function confirmSaved(saved: Promise<void>) {
  // Also reports a refusal that arrives after the timeout
  saved.catch(console.error)
  await Promise.race([saved, new Promise((resolve) => setTimeout(resolve, SAVE_TIMEOUT_MS))])
}

export async function addCry(uid: string, cry: Omit<Cry, 'id'>) {
  if (!db) {
    writeLocalCries(uid, [...readLocalCries(uid), { ...cry, id: crypto.randomUUID() }])
    notifyLocalListeners()
    return
  }
  await confirmSaved(setDoc(doc(criesCollection(db, uid)), cry))
}

export async function deleteCry(uid: string, id: string) {
  if (!db) {
    writeLocalCries(
      uid,
      readLocalCries(uid).filter((cry) => cry.id !== id),
    )
    notifyLocalListeners()
    return
  }
  await confirmSaved(deleteDoc(doc(criesCollection(db, uid), id)))
}

export async function updatePreferences(uid: string, changes: Partial<Preferences>) {
  if (!db) {
    writeLocalPreferences(uid, { ...readLocalPreferences(uid), ...changes })
    notifyLocalListeners()
    return
  }
  await confirmSaved(setDoc(userDoc(db, uid), { preferences: changes }, { merge: true }))
}

/** Brings every setting back to its default, except for the reasons and the name. */
export async function resetPreferences(uid: string) {
  const { reasonLabels: _reasons, displayName: _name, ...defaults } = DEFAULT_PREFERENCES
  await updatePreferences(uid, defaults)
}

/** Saves changed reasons of cries together with the labels, so they cannot get out of step. */
export async function updateReasons(
  uid: string,
  changedCries: Pick<Cry, 'id' | 'reasons'>[],
  reasonLabels: string[],
) {
  if (!db) {
    const changes = new Map(changedCries.map(({ id, reasons }) => [id, reasons]))
    writeLocalCries(
      uid,
      readLocalCries(uid).map((cry) => ({ ...cry, reasons: changes.get(cry.id) ?? cry.reasons })),
    )
    await updatePreferences(uid, { reasonLabels })
    return
  }
  const batch = writeBatch(db)
  for (const { id, reasons } of changedCries) {
    batch.update(doc(criesCollection(db, uid), id), { reasons })
  }
  batch.set(userDoc(db, uid), { preferences: { reasonLabels } }, { merge: true })
  await confirmSaved(batch.commit())
}

/**
 * Copies what was saved in this browser before the data moved to Firestore, once.
 * The browser's copy is kept. Cries keep their id, so a repeated import adds no duplicates.
 */
export async function importLocalData(uid: string) {
  if (!db) return
  // The dev user's cries go to whoever signs in first on the dev server
  const sources = import.meta.env.DEV ? [DEV_USER_UID, uid] : [uid]

  for (const source of sources) {
    if (isImported(source)) continue
    const cries = readLocalCries(source)
    const preferences = readLocalPreferences(source)
    const hasPreferences = Object.keys(preferences).length > 0
    if (cries.length === 0 && !hasPreferences) continue

    const batch = writeBatch(db)
    for (const { id, ...cry } of cries) batch.set(doc(criesCollection(db, uid), id), cry)
    if (hasPreferences) batch.set(userDoc(db, uid), { preferences }, { merge: true })
    // Resolves only once the server has everything
    await batch.commit()
    markImported(source)
  }
}
