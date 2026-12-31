import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth'
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { auth } from '../firebase'
import { AuthContext, DEV_USER_UID, type AppUser, type AuthContextValue } from './AuthContext'

/** Stands in for a Google account in development until Firebase is set up. */
const DEV_USER: AppUser = {
  uid: DEV_USER_UID,
  displayName: 'Dev User',
  email: null,
  photoURL: null,
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null)
  const [loading, setLoading] = useState(auth !== null)

  useEffect(() => {
    if (!auth) return
    return onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser)
      setLoading(false)
    })
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      signIn: async () => {
        if (auth) {
          await signInWithPopup(auth, new GoogleAuthProvider())
        } else if (import.meta.env.DEV) {
          setUser(DEV_USER)
        } else {
          throw new Error('Firebase is not configured')
        }
      },
      signOut: async () => {
        if (auth) await firebaseSignOut(auth)
        else setUser(null)
      },
    }),
    [user, loading],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
