import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import type { Ref } from 'react'

/** The page of the PDF without its margins, at the scale of its sections. */
const HEADER_WIDTH = 645

interface PdfHeaderProps {
  title: string
  /** E.g. "Downloaded on 31.12.2027, 18:30" or "Shared on …". */
  note: string
  ref: Ref<HTMLDivElement>
}

/** The top of the PDF and the image: the title and the note. Not visible on the page itself. */
export function PdfHeader({ title, note, ref }: PdfHeaderProps) {
  return (
    <Box aria-hidden sx={{ position: 'fixed', top: 0, left: -9999 }}>
      <Box ref={ref} sx={{ width: HEADER_WIDTH }}>
        <Typography
          variant="h1"
          component="div"
          // Only very long names need a second line
          sx={{
            pt: 1,
            // The image is narrower and sets a smaller size
            fontSize: 'var(--title-size, 2.5rem)',
            lineHeight: 1.35,
            textAlign: 'center',
            textWrap: 'balance',
            overflowWrap: 'anywhere',
          }}
        >
          {title}
        </Typography>
        <Typography
          data-download-note
          sx={{ pb: 1, fontSize: '0.875rem', lineHeight: 1.5, textAlign: 'center' }}
        >
          {note}
        </Typography>
      </Box>
    </Box>
  )
}
