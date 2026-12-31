import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import { useState, type FormEvent } from 'react'
import { DEFAULT_REASON } from '../cries/cry'
import { findReason, MAX_REASON_LENGTH } from '../cries/reasons'

interface ReasonDialogProps {
  /** The label to edit, or `null` to add a new one. */
  reason: string | null
  knownReasons: string[]
  /** How many cries use the label. */
  cryCount: number
  onSave: (name: string) => Promise<void>
  /** Gets the label that takes over the cries of the deleted one. */
  onDelete: (replacement: string) => Promise<void>
  onClose: () => void
}

/** Adds, renames or deletes a label. Mount it to open it. */
export function ReasonDialog({
  reason,
  knownReasons,
  cryCount,
  onSave,
  onDelete,
  onClose,
}: ReasonDialogProps) {
  const [name, setName] = useState(reason ?? '')
  const [deleting, setDeleting] = useState(false)
  const [replacement, setReplacement] = useState(DEFAULT_REASON)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)

  const newName = name.trim()
  const others = knownReasons.filter((other) => other !== reason)
  const taken = findReason(others, newName)
  const cries = cryCount === 1 ? '1 cry uses' : `${cryCount} cries use`

  const run = async (action: () => Promise<void>) => {
    setBusy(true)
    setFailed(false)
    try {
      await action()
      onClose()
    } catch (error) {
      console.error(error)
      setFailed(true)
      setBusy(false)
    }
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (busy) return
    if (deleting) run(() => onDelete(replacement))
    else if (newName === reason) onClose()
    else if (newName !== '' && !taken) run(() => onSave(newName))
  }

  const title = deleting ? `Delete "${reason}"?` : reason === null ? 'New label' : 'Edit label'

  return (
    <Dialog
      open
      fullWidth
      maxWidth="xs"
      onClose={busy ? undefined : onClose}
      aria-labelledby="reason-dialog-title"
    >
      <form onSubmit={handleSubmit} noValidate>
        <DialogTitle id="reason-dialog-title" sx={{ overflowWrap: 'anywhere' }}>
          {title}
        </DialogTitle>
        <DialogContent>
          {deleting ? (
            <>
              <DialogContentText sx={{ mb: 2 }}>
                {cries} this label. Which label should replace it?
              </DialogContentText>
              <TextField
                select
                fullWidth
                size="small"
                id="reason-replacement"
                label="Move to"
                margin="dense"
                value={replacement}
                onChange={(event) => setReplacement(event.target.value)}
                helperText={
                  replacement === DEFAULT_REASON
                    ? 'Cries that also have another label just keep that one.'
                    : undefined
                }
              >
                {others.map((other) => (
                  <MenuItem key={other} value={other}>
                    {other}
                  </MenuItem>
                ))}
              </TextField>
            </>
          ) : (
            <TextField
              autoFocus
              fullWidth
              size="small"
              id="reason-name"
              label="Name"
              margin="dense"
              value={name}
              onChange={(event) => setName(event.target.value)}
              error={taken !== undefined}
              helperText={taken && `"${taken}" already exists.`}
              slotProps={{ htmlInput: { maxLength: MAX_REASON_LENGTH } }}
            />
          )}
          {failed && (
            <Alert severity="error" sx={{ mt: 2 }}>
              That did not work. Please try again.
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          {reason !== null && !deleting && (
            <Button
              disabled={busy}
              onClick={() => (cryCount > 0 ? setDeleting(true) : run(() => onDelete(DEFAULT_REASON)))}
              sx={{ mr: 'auto' }}
            >
              Delete
            </Button>
          )}
          <Button disabled={busy} onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={busy || (!deleting && (newName === '' || taken !== undefined))}
          >
            {deleting ? 'Delete' : reason === null ? 'Add' : 'Save'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}
