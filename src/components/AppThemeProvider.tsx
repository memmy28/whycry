import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import { useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import { createAppTheme } from '../theme'
import { ThemeNameContext } from '../ThemeNameContext'
import { findTheme } from '../themes'

/** Remembers the theme on this device, for the time before the user's data is loaded. */
const STORAGE_KEY = 'whycry.theme'

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState(() => localStorage.getItem(STORAGE_KEY))
  const colors = findTheme(name)
  const theme = useMemo(() => createAppTheme(colors), [colors])

  useLayoutEffect(() => {
    localStorage.setItem(STORAGE_KEY, colors.name)
    // Colors the browser's own bars
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', colors.dark)
  }, [colors])

  return (
    <ThemeNameContext value={setName}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeNameContext>
  )
}
