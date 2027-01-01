import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { Ref } from 'react'
import { CRY_LEVELS } from '../cries/cry'
import type { CryFilters } from '../cries/overview'
import { Pill } from './Pill'

/** The size of the sections in the PDF, for the filters to line up with them. */
const CONTENT_WIDTH = 382
/** The page without its margins, at the same scale. */
const HEADER_WIDTH = 645

interface PdfHeaderProps {
  title: string
  filters: CryFilters
  ref: Ref<HTMLDivElement>
}

/** The top of the PDF and the image: the title and the selected filters. Not visible on the page itself. */
export function PdfHeader({ title, filters, ref }: PdfHeaderProps) {
  const levels = CRY_LEVELS.filter(({ value }) => filters.levels.includes(value))
  const isFiltered = filters.reasons.length > 0 || levels.length > 0 || filters.excludeHappy
  const rows = [
    { name: 'Reasons', tags: filters.reasons },
    { name: 'Level', tags: levels.map(({ label }) => label) },
    { name: 'Exclude Happy-Cries', tags: [filters.excludeHappy ? 'Yes' : 'No'] },
  ].filter(({ tags }) => tags.length > 0)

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
        {isFiltered && (
          <Stack spacing={0.75} sx={{ width: CONTENT_WIDTH, mx: 'auto', mt: 0.5 }}>
            {rows.map(({ name, tags }) => (
              <Stack key={name} direction="row" spacing={1}>
                <Typography sx={{ flexShrink: 0, fontWeight: 700, lineHeight: '30px' }}>
                  {name}:
                </Typography>
                <Stack
                  direction="row"
                  useFlexGap
                  spacing={0.5}
                  // Without spare width, rounding in the PDF could wrap the last tag
                  sx={{ flex: 1, flexWrap: 'wrap', minWidth: 0 }}
                >
                  {tags.map((tag) => (
                    <Pill key={tag} filled>
                      <Box component="span" sx={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {tag}
                      </Box>
                    </Pill>
                  ))}
                </Stack>
              </Stack>
            ))}
          </Stack>
        )}
      </Box>
    </Box>
  )
}
