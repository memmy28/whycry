import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { Ref } from 'react'
import { CRY_LEVELS } from '../cries/cry'
import type { CryFilters } from '../cries/overview'
import { Pill } from './Pill'

interface PdfHeaderProps {
  title: string
  filters: CryFilters
  ref: Ref<HTMLDivElement>
}

/** The top of the PDF: its title and the selected filters. Not visible on the page itself. */
export function PdfHeader({ title, filters, ref }: PdfHeaderProps) {
  const labels = [
    ...filters.reasons,
    ...CRY_LEVELS.filter(({ value }) => filters.levels.includes(value)).map(({ label }) => label),
    ...(filters.excludeHappy ? ['Exclude Happy-Cries'] : []),
  ]

  return (
    <Box aria-hidden sx={{ position: 'fixed', top: 0, left: -9999 }}>
      <Box ref={ref} sx={{ width: 382 }}>
        <Typography
          variant="h1"
          component="div"
          // Small enough for the longest month, with room for the swirls of the font.
          // Only long names need a second line.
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
        {labels.length > 0 && (
          <Stack
            direction="row"
            useFlexGap
            spacing={0.5}
            sx={{ flexWrap: 'wrap', justifyContent: 'center', mt: 0.5 }}
          >
            {labels.map((label) => (
              <Pill key={label} filled>
                <Box component="span" sx={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {label}
                </Box>
              </Pill>
            ))}
          </Stack>
        )}
      </Box>
    </Box>
  )
}
