import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import FormControlLabel from '@mui/material/FormControlLabel'
import { useState } from 'react'

interface SaveHintDialogProps {
  open: boolean
  onClose: (dontShowAgain: boolean) => void
}

export function SaveHintDialog({ open, onClose }: SaveHintDialogProps) {
  const [dontShowAgain, setDontShowAgain] = useState(false)
  const close = () => onClose(dontShowAgain)

  return (
    <Dialog open={open} onClose={close} aria-labelledby="save-hint-title">
      <DialogTitle id="save-hint-title">Ready to save your cry?</DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ mb: 1 }}>
          Your cry isn&apos;t saved yet. Tap the + at the bottom again to add it.
        </DialogContentText>
        <FormControlLabel
          control={
            <Checkbox
              checked={dontShowAgain}
              onChange={(event) => setDontShowAgain(event.target.checked)}
            />
          }
          label="Don't show this message again"
        />
      </DialogContent>
      <DialogActions>
        <Button variant="contained" onClick={close}>
          Got it
        </Button>
      </DialogActions>
    </Dialog>
  )
}
