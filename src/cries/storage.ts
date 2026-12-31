import {
  collection,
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
import {
  isImported,
  markImported,
  readLocalCries,
  readLocalPreferences,
  writeLocalCries,
  writeLocalPreferences,
} from './localStorage'

// Firestore layout, see also firestore.rules:
//   users/{uid}               { preferences }
//   users/{uid}/cries/{id}    a cry without its id

export interface Preferences {
  /** Offer the "Teary eyes" level. */
  logTearyEyes: boolean
  /** Explain the "+" button when a finished form is not saved. */
  showSaveHint: boolean
}

const DEFAULT_PREFERENCES: Preferences = { logTearyEyes: true, showSaveHint: true }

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
 * Rejects if the server refuses the cry. Without a connection, Firestore keeps the
 * cry on this device and sends it later, so this resolves after a short wait.
 */
export async function addCry(uid: string, cry: Omit<Cry, 'id'>) {
  if (!db) {
    writeLocalCries(uid, [...readLocalCries(uid), { ...cry, id: crypto.randomUUID() }])
    notifyLocalListeners()
    return
  }
  const saved = setDoc(doc(criesCollection(db, uid)), cry)
  // Also reports a refusal that arrives after the timeout
  saved.catch(console.error)
  await Promise.race([saved, new Promise((resolve) => setTimeout(resolve, SAVE_TIMEOUT_MS))])
}

export async function updatePreferences(uid: string, changes: Partial<Preferences>) {
  if (!db) {
    writeLocalPreferences(uid, { ...readLocalPreferences(uid), ...changes })
    notifyLocalListeners()
    return
  }
  await setDoc(userDoc(db, uid), { preferences: changes }, { merge: true })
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
