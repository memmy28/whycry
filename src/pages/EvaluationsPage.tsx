import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import dayjs from 'dayjs'
import { useMemo, useState } from 'react'
import { CryCalendar } from '../components/CryCalendar'
import { CryDistribution } from '../components/CryDistribution'
import { CryFilterPills } from '../components/CryFilterPills'
import { CryLevelChart } from '../components/CryLevelChart'
import { CryReasonChart } from '../components/CryReasonChart'
import { CryTimeChart } from '../components/CryTimeChart'
import { HappySadChart } from '../components/HappySadChart'
import { MonthDrops } from '../components/MonthDrops'
import { TopDay } from '../components/TopDay'
import { TotalDrops } from '../components/TotalDrops'
import { YearMenu } from '../components/YearMenu'
import {
  countDays,
  countHappySad,
  countReasons,
  countTimes,
  evaluate,
  getDistribution,
  getTopDay,
  sumLevels,
} from '../cries/evaluation'
import type { EvaluationSection } from '../cries/evaluationSections'
import { filterMonths, getMonths, NO_FILTERS, type CryFilters } from '../cries/overview'
import { useUserData } from '../cries/UserDataContext'

export function EvaluationsPage() {
  const { cries, preferences } = useUserData()
  const currentYear = dayjs().year()
  const [year, setYear] = useState<number | null>(currentYear)
  const [filters, setFilters] = useState<CryFilters>(NO_FILTERS)

  const months = useMemo(() => getMonths(cries), [cries])
  // The current year can always be picked, the others only if they have cries
  const years = [...new Set([currentYear, ...cries.map(({ date }) => Number(date.slice(0, 4)))])]
    .sort((a, b) => b - a)

  const shownMonths = useMemo(() => filterMonths(months, filters), [months, filters])
  const shownCries = shownMonths.flatMap((month) => month.cries)
  /** No matter the filters. */
  const yearHasCries = cries.some(({ date }) => year === null || Number(date.slice(0, 4)) === year)

  const evaluation = evaluate(shownMonths, year)
  const distribution = getDistribution(shownCries, year)
  const topDay = getTopDay(shownCries, year)
  const isShown = (section: EvaluationSection) => !preferences.hiddenEvaluations.includes(section)

  return (
    <>
      <Typography
        variant="h1"
        sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.25 }}
      >
        Cry-nalysis
        <YearMenu years={years} value={year} onChange={setYear} />
      </Typography>
      {cries.length > 0 && (
        <Stack
          direction="row"
          role="group"
          aria-label="Filters"
          useFlexGap
          spacing={0.5}
          sx={{ flexWrap: 'wrap', mt: 1.5, mb: 4 }}
        >
          <CryFilterPills
            cries={cries}
            filters={filters}
            onChange={(changes) => setFilters({ ...filters, ...changes })}
          />
        </Stack>
      )}
      <TotalDrops {...evaluation} />
      {evaluation.total === 0 ? (
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Typography variant="h2" gutterBottom>
            {yearHasCries ? 'No matching cries' : 'Nothing to cry-nalyze yet'}
          </Typography>
          <Typography>
            {yearHasCries
              ? `No cries${year === null ? '' : ` in ${year}`} match your filters.`
              : `No cries logged${year === null ? '' : ` in ${year}`} yet. After your first one, you'll see here when, why and how much you cry.`}
          </Typography>
        </Box>
      ) : (
        <>
          {isShown('monthly') && (
            <CryDistribution
              months={distribution}
              lastMonth={year === currentYear ? dayjs().month() : 11}
            >
              <MonthDrops {...evaluation} showYear={year === null} />
            </CryDistribution>
          )}
          {isShown('daily') && (
            <CryCalendar
              // Forgets the selected day
              key={year}
              years={year === null ? years : [year]}
              days={countDays(shownCries)}
            >
              {topDay && <TopDay {...topDay} showYear={year === null} />}
            </CryCalendar>
          )}
          {isShown('levels') && <CryLevelChart counts={sumLevels(distribution)} />}
          {isShown('reasons') && <CryReasonChart reasons={countReasons(shownCries, year)} />}
          {isShown('times') && <CryTimeChart counts={countTimes(shownCries, year)} />}
          {isShown('happySad') && <HappySadChart {...countHappySad(shownCries, year)} />}
        </>
      )}
    </>
  )
}
