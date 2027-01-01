import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import type { Ref } from 'react'

/** The page of the PDF without its margins, at the scale of its sections. */
const HEADER_WIDTH = 645

interface PdfHeaderProps {
  title: string
  ref: Ref<HTMLDivElement>
}

/** The top of the PDF and the image: the title. Not visible on the page itself. */
export function PdfHeader({ title, ref }: PdfHeaderProps) {
  return (
    <Box aria-hidden sx={{ position: 'fixed', top: 0, left: -9999 }}>
      <Box ref={ref} sx={{ width: HEADER_WIDTH }}>
        <Typography
          variant="h1"
          component="div"
          // Only very long names need a second line
          sx={{
            py: 1,
            fontSize: '1.75rem',
            lineHeight: 1.35,
            textAlign: 'center',
            textWrap: 'balance',
            overflowWrap: 'anywhere',
          }}
        >
          {title}
        </Typography>
      </Box>
    </Box>
  )
}
