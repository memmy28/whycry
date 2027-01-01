import ButtonBase from '@mui/material/ButtonBase'
import CircularProgress from '@mui/material/CircularProgress'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import { DownloadSimpleIcon, ExportIcon } from '@phosphor-icons/react'
import { useId, useState } from 'react'
import { Pill } from './Pill'

interface ShareMenuProps {
  /** True while a file is being created. */
  busy: boolean
  onShare: () => void
  onDownloadPdf: () => void
  onDownloadImage: () => void
  /** How many images there are if each heading gets its own. */
  imageCount: number
  onDownloadImages: () => void
}

/** A pill that opens a menu with the ways to share. */
export function ShareMenu({
  busy,
  onShare,
  onDownloadPdf,
  onDownloadImage,
  imageCount,
  onDownloadImages,
}: ShareMenuProps) {
  const id = useId()
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)

  return (
    <>
      <ButtonBase
        aria-label={busy ? 'Creating the file' : 'Share'}
        aria-haspopup="menu"
        aria-expanded={anchor !== null}
        aria-controls={anchor ? id : undefined}
        disabled={busy}
        onClick={(event) => setAnchor(event.currentTarget)}
        sx={{ flexShrink: 0, mt: 0.75, borderRadius: 999 }}
      >
        <Pill filled={false}>
          {busy ? (
            <CircularProgress size={16} color="inherit" />
          ) : (
            <ExportIcon size={16} weight="bold" />
          )}
        </Pill>
      </ButtonBase>
      <Menu
        id={id}
        anchorEl={anchor}
        open={anchor !== null}
        onClose={() => setAnchor(null)}
        slotProps={{ list: { 'aria-label': 'Share' } }}
      >
        <MenuItem
          sx={{ gap: 1 }}
          onClick={() => {
            setAnchor(null)
            onShare()
          }}
        >
          <ExportIcon size={18} weight="bold" />
          Share with friends
        </MenuItem>
        <MenuItem
          sx={{ gap: 1 }}
          onClick={() => {
            setAnchor(null)
            onDownloadPdf()
          }}
        >
          <DownloadSimpleIcon size={18} weight="bold" />
          Download PDF
        </MenuItem>
        <MenuItem
          sx={{ gap: 1 }}
          onClick={() => {
            setAnchor(null)
            onDownloadImage()
          }}
        >
          <DownloadSimpleIcon size={18} weight="bold" />
          Download image
        </MenuItem>
        {imageCount > 1 && (
          <MenuItem
            sx={{ gap: 1 }}
            onClick={() => {
              setAnchor(null)
              onDownloadImages()
            }}
          >
            <DownloadSimpleIcon size={18} weight="bold" />
            Download images ({imageCount})
          </MenuItem>
        )}
      </Menu>
    </>
  )
}
