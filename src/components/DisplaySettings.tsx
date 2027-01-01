import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { updatePreferences } from '../cries/storage'
import { useUserData } from '../cries/UserDataContext'
import { findTheme, THEMES } from '../themes'
import { ChoiceGroup } from './ChoiceGroup'
import { Pill } from './Pill'

const THEME_OPTIONS = THEMES.map(({ name }) => ({ value: name, label: name }))

/** The three colors of a theme as stripes in a small circle. */
function ThemeSwatch({ name }: { name: string }) {
  const { dark, medium, light } = findTheme(name)
  return (
    <Box
      component="span"
      sx={{
        width: 18,
        height: 18,
        mr: 0.75,
        border: '1px solid',
        borderRadius: '50%',
        background: `linear-gradient(90deg, ${dark} 33%, ${medium} 33% 67%, ${light} 67%)`,
      }}
    />
  )
}

export function DisplaySettings() {
  const uid = useAuth().user!.uid
  const { theme } = useUserData().preferences
  const [failed, setFailed] = useState(false)

  const changeTheme = async (name: string) => {
    setFailed(false)
    try {
      await updatePreferences(uid, { theme: name })
    } catch (error) {
      console.error(error)
      setFailed(true)
    }
  }

  return (
    <section aria-labelledby="display-settings">
      <Typography variant="h2" id="display-settings" gutterBottom>
        Display
      </Typography>
      <Stack direction="row" spacing={1.5} sx={{ alignItems: 'baseline' }}>
        <Typography id="theme">Theme:</Typography>
        <ChoiceGroup
          labelledBy="theme"
          options={THEME_OPTIONS}
          value={findTheme(theme).name}
          onChange={changeTheme}
          renderOption={({ value, label }, selected) => (
            <Pill filled={selected}>
              <ThemeSwatch name={value} />
              {label}
            </Pill>
          )}
          sx={{ flexWrap: 'wrap', gap: 0.5 }}
        />
      </Stack>
      {failed && (
        <Alert severity="error" sx={{ mt: 1 }}>
          Your change could not be saved. Please try again.
        </Alert>
      )}
    </section>
  )
}
