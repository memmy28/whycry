import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormGroup from '@mui/material/FormGroup'
import { useEffect, useState } from 'react'
import { EVALUATION_TITLES, type EvaluationSection } from '../cries/evaluationSections'
import { downloadFile } from '../evaluationImage'

/** The overview is everything below the main heading that has no own heading. */
export type ShareOption = 'overview' | EvaluationSection

interface ShareDialogProps {
  options: ShareOption[]
  createImage: (selected: ShareOption[]) => Promise<File>
  onClose: () => void
}

const getLabel = (option: ShareOption) =>
  option === 'overview' ? 'Overview' : EVALUATION_TITLES[option]

/**
 * Creates an image of the picked sections and hands it to the share menu of the device. That menu
 * only opens right after a tap, so the image is created and shown first. Mount it to open it.
 */
export function ShareDialog({ options, createImage, onClose }: ShareDialogProps) {
  const [selected, setSelected] = useState<ShareOption[]>([])
  const [image, setImage] = useState<{ file: File; url: string }>()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string>()

  const imageUrl = image?.url
  useEffect(() => {
    if (imageUrl) return () => URL.revokeObjectURL(imageUrl)
  }, [imageUrl])

  const canShare = image !== undefined && !!navigator.canShare?.({ files: [image.file] })

  const toggle = (option: ShareOption) =>
    setSelected(
      selected.includes(option)
        ? selected.filter((other) => other !== option)
        : [...selected, option],
    )

  const handleCreate = async () => {
    setBusy(true)
    setError(undefined)
    try {
      const file = await createImage(selected)
      setImage({ file, url: URL.createObjectURL(file) })
    } catch (error) {
      console.error(error)
      setError('The image could not be created. Please try again.')
    }
    setBusy(false)
  }

  const handleShare = async () => {
    setBusy(true)
    setError(undefined)
    try {
      // Only the file, because some apps drop it if there is also a text
      await navigator.share({ files: [image!.file] })
      onClose()
    } catch (error) {
      setBusy(false)
      // The share menu was closed without picking anything
      if (error instanceof DOMException && error.name === 'AbortError') return
      console.error(error)
      setError('The image could not be shared. Please try again.')
    }
  }

  return (
    <Dialog open fullWidth maxWidth="xs" onClose={busy ? undefined : onClose} aria-labelledby="share-title">
      <DialogTitle id="share-title">Share with friends</DialogTitle>
      <DialogContent>
        {image ? (
          <>
            <Box
              component="img"
              src={image.url}
              alt={`Preview: ${selected.map(getLabel).join(', ')}`}
              sx={{
                display: 'block',
                maxWidth: '100%',
                maxHeight: '55vh',
                mx: 'auto',
                border: 2,
                borderColor: 'primary.main',
                borderRadius: 1,
              }}
            />
            {!canShare && (
              <DialogContentText sx={{ mt: 2 }}>
                This browser can&apos;t share images directly. Download it and send it yourself.
              </DialogContentText>
            )}
          </>
        ) : (
          <>
            <DialogContentText id="share-options" sx={{ mb: 1 }}>
              What do you want to share?
            </DialogContentText>
            <FormGroup role="group" aria-labelledby="share-options">
              {options.map((option) => (
                <FormControlLabel
                  key={option}
                  label={getLabel(option)}
                  control={
                    <Checkbox
                      checked={selected.includes(option)}
                      disabled={busy}
                      onChange={() => toggle(option)}
                      sx={{ py: 0.5, color: 'primary.main' }}
                    />
                  }
                />
              ))}
            </FormGroup>
          </>
        )}
        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}
      </DialogContent>
      <DialogActions>
        {image ? (
          <>
            <Button
              disabled={busy}
              onClick={() => {
                setImage(undefined)
                setError(undefined)
              }}
            >
              Back
            </Button>
            {canShare ? (
              <Button variant="contained" disabled={busy} onClick={handleShare}>
                Share
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={() => {
                  downloadFile(image.file, image.file.name)
                  onClose()
                }}
              >
                Download
              </Button>
            )}
          </>
        ) : (
          <>
            <Button disabled={busy} onClick={onClose}>
              Cancel
            </Button>
            <Button
              variant="contained"
              disabled={busy || selected.length === 0}
              onClick={handleCreate}
            >
              {busy ? 'Creating…' : 'Create image'}
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  )
}
