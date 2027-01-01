import Box from '@mui/material/Box'
import dayjs from 'dayjs'
import type { Evaluation } from '../cries/evaluation'
import { StatDrop, StatDropRow, StatNumber } from './StatDrop'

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
        mb: months.length > 3 ? 0 : 1,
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

/** Which months had the most and the fewest cries, and how many a month has on average. */
export function MonthDrops({
  mostMonths,
  leastMonths,
  monthAverage,
  showYear,
}: Evaluation & { showYear: boolean }) {
  return (
    <StatDropRow>
      <StatDrop label={['Most cried', 'month']}>
        <MonthNames months={mostMonths} showYear={showYear} />
      </StatDrop>
      <StatDrop label={['Least cried', 'month']}>
        <MonthNames months={leastMonths} showYear={showYear} />
      </StatDrop>
      <StatDrop label={['Average', 'a month']}>
        <StatNumber>{Math.round(monthAverage * 10) / 10}</StatNumber>
      </StatDrop>
    </StatDropRow>
  )
}
