import { createContext, useContext } from 'react'

/** The local user that stands in for a Google account until Firebase is set up. */
export const DEV_USER_UID = 'dev-user'

export interface AppUser {
  uid: string
  displayName: string | null
  email: string | null
  photoURL: string | null
}

export interface AuthContextValue {
  user: AppUser | null
  /** True until the stored session has been checked. */
  loading: boolean
  signIn: () => Promise<void>
  signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used within an AuthProvider')
  return value
}
