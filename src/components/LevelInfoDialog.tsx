import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { CRY_LEVELS } from '../cries/cry'

interface LevelInfoDialogProps {
  levels: readonly (typeof CRY_LEVELS)[number][]
  open: boolean
  onClose: () => void
}

export function LevelInfoDialog({ levels, open, onClose }: LevelInfoDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} aria-labelledby="level-info-title">
      <DialogTitle id="level-info-title">Cry-Levels</DialogTitle>
      <DialogContent>
        <Stack spacing={1.5}>
          {levels.map(({ value, label, description }) => (
            <Typography key={value}>
              <strong>{label}:</strong> {description}
            </Typography>
          ))}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  )
}
