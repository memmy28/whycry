import Alert from '@mui/material/Alert'
import { useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import { LoadingScreen } from '../components/LoadingScreen'
import { useSetThemeName } from '../ThemeNameContext'
import type { Cry } from './cry'
import { importLocalData, subscribeToUserData, type Preferences } from './storage'
import { UserDataContext } from './UserDataContext'

/** Loads the user's data before showing the children. Needs a `key` per user. */
export function UserDataProvider({ uid, children }: { uid: string; children: ReactNode }) {
  const [cries, setCries] = useState<Cry[]>()
  const [preferences, setPreferences] = useState<Preferences>()
  const [failed, setFailed] = useState(false)
  const setThemeName = useSetThemeName()
  const themeName = preferences?.theme

  useEffect(() => {
    // A failed import is tried again the next time the app opens
    importLocalData(uid).catch(console.error)
    return subscribeToUserData(uid, {
      onCries: setCries,
      onPreferences: setPreferences,
      onError: (error) => {
        console.error(error)
        setFailed(true)
      },
    })
  }, [uid])

  // Before painting, so the app never flashes in another theme
  useLayoutEffect(() => {
    if (themeName !== undefined) setThemeName(themeName)
  }, [themeName, setThemeName])

  const value = useMemo(
    () => (cries && preferences ? { cries, preferences } : null),
    [cries, preferences],
  )

  if (failed) {
    return (
      <Alert severity="error" sx={{ m: 3 }}>
        Your data could not be loaded. Please reload the page.
      </Alert>
    )
  }
  if (!value) return <LoadingScreen />
  return <UserDataContext value={value}>{children}</UserDataContext>
}
