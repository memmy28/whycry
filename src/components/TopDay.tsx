import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import dayjs from 'dayjs'
import type { DaySummary } from '../cries/evaluation'
import { Pill } from './Pill'
import { StatDrop, StatDropRow } from './StatDrop'

/** The day with the most cries, next to how many there were and why. */
export function TopDay({ date, count, reasons, showYear }: DaySummary & { showYear: boolean }) {
  const day = dayjs(date)

  return (
    <StatDropRow>
      <StatDrop label={['Most cried', 'day']}>
        <Box sx={{ mb: 1, fontSize: '1.25rem', fontWeight: 700, lineHeight: 1.15 }}>
          <div>{day.format('D MMM')}</div>
          {showYear && <div>{day.format('YYYY')}</div>}
        </Box>
      </StatDrop>
      <Box component="dd" sx={{ gridColumn: 'span 2', alignSelf: 'center', minWidth: 0, m: 0, ml: 1 }}>
        <Typography sx={{ mb: 1, fontSize: '1.25rem', fontWeight: 700, lineHeight: 1.3 }}>
          {count === 1 ? '1 cry' : `${count} cries`}
        </Typography>
        <Stack direction="row" useFlexGap spacing={0.5} sx={{ flexWrap: 'wrap' }}>
          {reasons.map((reason) => (
            <Pill key={reason} filled>
              <Box component="span" sx={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {reason}
              </Box>
            </Pill>
          ))}
        </Stack>
      </Box>
    </StatDropRow>
  )
}
