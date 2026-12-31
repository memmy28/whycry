import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { ReasonSettings } from '../components/ReasonSettings'
import { TimeSettings } from '../components/TimeSettings'

export function SettingsPage() {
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
        <section aria-labelledby="display-settings">
          <Typography variant="h2" id="display-settings" gutterBottom>
            Display
          </Typography>
          <Typography>Display settings will be added soon.</Typography>
        </section>
      </Stack>
    </>
  )
}
