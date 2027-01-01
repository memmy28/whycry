import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { ArrowCounterClockwiseIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { DisplaySettings } from '../components/DisplaySettings'
import { ReasonSettings } from '../components/ReasonSettings'
import { ResetSettingsDialog } from '../components/ResetSettingsDialog'
import { TimeSettings } from '../components/TimeSettings'
import { resetPreferences } from '../cries/storage'

export function SettingsPage() {
  const uid = useAuth().user!.uid
  const [resetting, setResetting] = useState(false)

  return (
    <>
      <Typography variant="h1">Settings</Typography>
      <Stack spacing={3} sx={{ mt: 2 }}>
        <ReasonSettings />
        <TimeSettings />
        <section aria-labelledby="evaluation-settings">
          <Typography variant="h2" id="evaluation-settings" gutterBottom>
            Evaluations
          </Typography>
          <Typography>Evaluation settings will be added soon.</Typography>
        </section>
        <DisplaySettings />
        <Button
          variant="contained"
          size="large"
          startIcon={<ArrowCounterClockwiseIcon weight="bold" />}
          onClick={() => setResetting(true)}
        >
          Reset settings
        </Button>
      </Stack>

      {resetting && (
        <ResetSettingsDialog
          onReset={async () => {
            await resetPreferences(uid)
            setResetting(false)
          }}
          onClose={() => setResetting(false)}
        />
      )}
    </>
  )
}
