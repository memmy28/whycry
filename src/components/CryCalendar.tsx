import Box from '@mui/material/Box'
import type { Theme } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import dayjs from 'dayjs'
import { useState, type ReactNode } from 'react'
import { PDF_HIDDEN } from '../evaluationPdf'
import { EVALUATION_TITLES } from '../cries/evaluationSections'

/** Six months never take more weeks than this. */
const WEEKS = 28
/** From Monday to Sunday. */
const WEEKDAYS = ['M', '', 'W', '', 'F', '', '']

/** Darker for more cries: how much of the dark color is mixed into the light one. */
const COUNT_SHADES = [0, 52, 76, 100]
const MAX_SHADE = COUNT_SHADES.length - 1

const getColor =
  (count: number) =>
  ({ palette }: Theme) =>
    count === 0
      ? `color-mix(in srgb, ${palette.primary.main} 10%, transparent)`
      : `color-mix(in srgb, ${palette.primary.main} ${COUNT_SHADES[Math.min(count, MAX_SHADE)]}%, ${palette.secondary.main})`

const describe = (date: string, count: number) =>
  `${dayjs(date).format('DD.MM.YYYY')}: ${count === 0 ? 'no cries' : count === 1 ? '1 cry' : `${count} cries`}`

interface HalfYearProps {
  /** The first day, YYYY-MM-DD. */
  start: string
  days: Map<string, number>
  selected: string | undefined
  onSelect: (date: string) => void
}

/** Six months with a column for each week and a square for each day. */
function HalfYear({ start, days, selected, onSelect }: HalfYearProps) {
  const first = dayjs(start)
  const today = dayjs().format('YYYY-MM-DD')
  /** Days between the Monday of the first column and the first day. */
  const offset = (first.day() + 6) % 7
  const length = first.add(6, 'month').diff(first, 'day')

  return (
    <Box
      // The days with cries are also listed as text
      aria-hidden
      sx={{
        display: 'grid',
        gridTemplateColumns: `12px repeat(${WEEKS}, minmax(0, 1fr))`,
        gap: '2px',
        fontSize: '0.625rem',
        lineHeight: 1,
      }}
    >
      {WEEKDAYS.map((name, index) => (
        <Box key={index} sx={{ gridColumn: 1, gridRow: index + 2, alignSelf: 'center', height: 0 }}>
          <Box sx={{ transform: 'translateY(-50%)' }}>{name}</Box>
        </Box>
      ))}
      {Array.from({ length }, (_, index) => {
        const day = first.add(index, 'day')
        const date = day.format('YYYY-MM-DD')
        const position = offset + index
        const column = Math.floor(position / 7) + 2
        const upcoming = date > today

        return [
          day.date() === 1 && (
            <Box
              key={`month-${date}`}
              sx={{ gridColumn: column, gridRow: 1, mb: 0.25, whiteSpace: 'nowrap' }}
            >
              {day.format('MMM')}
            </Box>
          ),
          <Box
            key={date}
            onPointerOver={upcoming ? undefined : () => onSelect(date)}
            sx={{
              gridColumn: column,
              gridRow: (position % 7) + 2,
              aspectRatio: '1',
              borderRadius: '2px',
              bgcolor: getColor(days.get(date) ?? 0),
              opacity: upcoming ? 0.4 : 1,
              ...(date === selected && {
                outline: '2px solid',
                outlineColor: 'primary.main',
                outlineOffset: '1px',
              }),
            }}
          />,
        ]
      })}
    </Box>
  )
}

interface CryCalendarProps {
  years: number[]
  /** How many cries there are on each day with cries, by YYYY-MM-DD. */
  days: Map<string, number>
  /** Shown above the calendar. */
  children: ReactNode
}

/** A square for each day, darker for more cries. Tap a day for its number. */
export function CryCalendar({ years, days, children }: CryCalendarProps) {
  const [selected, setSelected] = useState<string>()

  return (
    <Box component="section" aria-labelledby="cry-calendar" sx={{ mt: 4 }}>
      <Typography variant="h2" id="cry-calendar" gutterBottom>
        {EVALUATION_TITLES.daily}
      </Typography>
      {children}
      <Box
        sx={{
          display: 'grid',
          gap: 1.5,
          mt: 1.5,
          p: 1,
          border: 2,
          borderColor: 'primary.main',
          borderRadius: 1,
          fontSize: '0.75rem',
          lineHeight: 1.3,
        }}
      >
        {years.toSorted((a, b) => a - b).map((year) => (
          <Box key={year} sx={{ display: 'grid', gap: 1.5 }}>
            {years.length > 1 && <Box sx={{ fontWeight: 700 }}>{year}</Box>}
            {['01', '07'].map((month) => (
              <HalfYear
                key={month}
                start={`${year}-${month}-01`}
                days={days}
                selected={selected}
                onSelect={setSelected}
              />
            ))}
            {/* The same for screen readers */}
            <Box component="ul" sx={{ position: 'absolute', m: 0, clipPath: 'inset(50%)' }}>
              {[...days]
                .filter(([date]) => Number(date.slice(0, 4)) === year)
                .sort(([a], [b]) => a.localeCompare(b))
                .map(([date, count]) => (
                  <li key={date}>{describe(date, count)}</li>
                ))}
            </Box>
          </Box>
        ))}

        <Box
          aria-hidden
          sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 1 }}
        >
          <Box {...PDF_HIDDEN} sx={{ fontWeight: selected ? 700 : 400 }}>
            {selected ? describe(selected, days.get(selected) ?? 0) : 'Tap a day to see its cries'}
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            {COUNT_SHADES.map((_, count) => (
              <Box key={count} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Box sx={{ width: 10, height: 10, borderRadius: '2px', bgcolor: getColor(count) }} />
                {count === MAX_SHADE ? `${count}+` : count}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
