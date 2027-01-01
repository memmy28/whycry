import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import { useState } from 'react'

interface ResetSettingsDialogProps {
  onReset: () => Promise<void>
  onClose: () => void
}

/** Asks before the settings are reset. Mount it to open it. */
export function ResetSettingsDialog({ onReset, onClose }: ResetSettingsDialogProps) {
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  const handleReset = async () => {
    setBusy(true)
    setFailed(false)
    try {
      await onReset()
    } catch (error) {
      console.error(error)
      setFailed(true)
      setBusy(false)
    }
  }

  return (
    <Dialog open onClose={busy ? undefined : onClose} aria-labelledby="reset-settings-title">
      <DialogTitle id="reset-settings-title">Reset settings?</DialogTitle>
      <DialogContent>
        <DialogContentText>
          All settings go back to their defaults. Your reasons and cries stay as they are.
        </DialogContentText>
        {failed && (
          <Alert severity="error" sx={{ mt: 2 }}>
            Your settings could not be reset. Please try again.
          </Alert>
        )}
      </DialogContent>
      <DialogActions>
        <Button disabled={busy} onClick={onClose}>
          Cancel
        </Button>
        <Button variant="contained" disabled={busy} onClick={handleReset}>
          Reset
        </Button>
      </DialogActions>
    </Dialog>
  )
}
