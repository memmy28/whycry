import { createContext, useContext } from 'react'
import type { Cry } from './cry'
import type { Preferences } from './storage'

export interface UserData {
  cries: Cry[]
  preferences: Preferences
}

export const UserDataContext = createContext<UserData | null>(null)

export function useUserData() {
  const value = useContext(UserDataContext)
  if (!value) throw new Error('useUserData must be used within a UserDataProvider')
  return value
}
