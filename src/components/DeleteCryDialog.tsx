import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import dayjs from 'dayjs'
import { useState } from 'react'
import type { Cry } from '../cries/cry'

interface DeleteCryDialogProps {
  cry: Cry
  onDelete: () => Promise<void>
  onClose: () => void
}

/** Asks before a cry is deleted. Mount it to open it. */
export function DeleteCryDialog({ cry, onDelete, onClose }: DeleteCryDialogProps) {
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  const handleDelete = async () => {
    setBusy(true)
    setFailed(false)
    try {
      await onDelete()
    } catch (error) {
      console.error(error)
      setFailed(true)
      setBusy(false)
    }
  }

  return (
    <Dialog open onClose={busy ? undefined : onClose} aria-labelledby="delete-cry-title">
      <DialogTitle id="delete-cry-title">Delete this cry?</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Your cry from {dayjs(cry.date).format('DD.MM.YYYY')} will be deleted. You can&apos;t undo
          this.
        </DialogContentText>
        {failed && (
          <Alert severity="error" sx={{ mt: 2 }}>
            Your cry could not be deleted. Please try again.
          </Alert>
        )}
      </DialogContent>
      <DialogActions>
        <Button disabled={busy} onClick={onClose}>
          Cancel
        </Button>
        <Button variant="contained" disabled={busy} onClick={handleDelete}>
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  )
}
