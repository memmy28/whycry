import Box from '@mui/material/Box'
import dayjs from 'dayjs'
import type { ReactNode } from 'react'
import type { Evaluation } from '../cries/evaluation'
import { DISPLAY_FONT } from '../theme'
import { Drop } from './Drop'

function StatDrop({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Box sx={{ position: 'relative', flex: 1, color: 'secondary.main', textAlign: 'center' }}>
      <Drop color="primary" sx={{ display: 'block', width: '100%' }} />
      <Box
        sx={{
          position: 'absolute',
          inset: '36% 8% 5%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Box component="dt" sx={{ fontSize: '0.75rem', fontWeight: 700, lineHeight: 1.3 }}>
          {label}
        </Box>
        <Box component="dd" sx={{ flexGrow: 1, display: 'grid', placeItems: 'center', m: 0 }}>
          {children}
        </Box>
      </Box>
    </Box>
  )
}

interface MonthNamesProps {
  /** YYYY-MM */
  months: string[]
  /** Needed when the months can be from different years. */
  showYear: boolean
}

/** More months with their years do not fit into a drop. */
const MAX_MONTHS_WITH_YEAR = 3

function MonthNames({ months, showYear }: MonthNamesProps) {
  if (months.length === 0) return '–'

  const shown = showYear ? months.slice(0, MAX_MONTHS_WITH_YEAR) : months
  const hidden = months.length - shown.length
  const names = shown.map((month) => dayjs(`${month}-01`).format(showYear ? 'MMM YYYY' : 'MMM'))

  // The smallest size leaves room for all twelve months of a year
  let fontSize = '0.6875rem'
  if (months.length === 1) fontSize = showYear ? '1.25rem' : '1.5rem'
  else if (showYear) fontSize = hidden > 0 ? '0.75rem' : '0.875rem'
  else if (months.length <= 4) fontSize = '1rem'

  return (
    <Box
      sx={{
        // Moves the names up a little from the center
        mb: 1.5,
        fontSize,
        fontWeight: 700,
        lineHeight: showYear ? 1.15 : 1.25,
        // Puts the year of a single month below it
        width: months.length === 1 ? 'min-content' : undefined,
      }}
    >
      {showYear ? names.map((name) => <div key={name}>{name}</div>) : names.join(', ')}
      {hidden > 0 && <div>+{hidden} more</div>}
    </Box>
  )
}

/** The key numbers, each in a big drop. */
export function StatDrops({ total, most, least, showYear }: Evaluation & { showYear: boolean }) {
  return (
    <Box component="dl" sx={{ display: 'flex', gap: 1, mt: 3, mb: 0 }}>
      <StatDrop label="Total cries">
        <Box sx={{ ...DISPLAY_FONT, fontSize: '2rem', lineHeight: 1 }}>{total}</Box>
      </StatDrop>
      <StatDrop label="Most cries">
        <MonthNames months={most} showYear={showYear} />
      </StatDrop>
      <StatDrop label="Least cries">
        <MonthNames months={least} showYear={showYear} />
      </StatDrop>
    </Box>
  )
}
