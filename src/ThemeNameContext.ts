import { createContext, useContext } from 'react'

/** Changes the theme of the whole app. */
export const ThemeNameContext = createContext<((name: string) => void) | null>(null)

export function useSetThemeName() {
  const value = useContext(ThemeNameContext)
  if (!value) throw new Error('useSetThemeName must be used within an AppThemeProvider')
  return value
}
