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

function MonthNames({ months }: { months: number[] }) {
  if (months.length === 0) return '–'
  // The smallest size leaves room for all twelve months
  const fontSize = months.length === 1 ? '1.5rem' : months.length <= 4 ? '1rem' : '0.6875rem'
  return (
    <Box
      sx={{
        // Moves the names up a little from the center
        mb: 1.5,
        fontSize,
        fontWeight: 700,
        lineHeight: 1.25,
      }}
    >
      {months.map((month) => dayjs(new Date(2000, month, 1)).format('MMM')).join(', ')}
    </Box>
  )
}

/** The key numbers, each in a big drop. */
export function StatDrops({ total, most, least }: Evaluation) {
  return (
    <Box component="dl" sx={{ display: 'flex', gap: 1, mt: 3, mb: 0 }}>
      <StatDrop label="Total cries">
        <Box sx={{ ...DISPLAY_FONT, fontSize: '2rem', lineHeight: 1 }}>{total}</Box>
      </StatDrop>
      <StatDrop label="Most cries">
        <MonthNames months={most} />
      </StatDrop>
      <StatDrop label="Least cries">
        <MonthNames months={least} />
      </StatDrop>
    </Box>
  )
}
