import Typography from '@mui/material/Typography'
import dayjs from 'dayjs'
import { useMemo, useState } from 'react'
import { CryCalendar } from '../components/CryCalendar'
import { CryDistribution } from '../components/CryDistribution'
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
import { getMonths } from '../cries/overview'
import { useUserData } from '../cries/UserDataContext'

export function EvaluationsPage() {
  const { cries } = useUserData()
  const currentYear = dayjs().year()
  const [year, setYear] = useState<number | null>(currentYear)

  const months = useMemo(() => getMonths(cries), [cries])
  // The current year can always be picked, the others only if they have cries
  const years = [...new Set([currentYear, ...cries.map(({ date }) => Number(date.slice(0, 4)))])]
    .sort((a, b) => b - a)

  const evaluation = evaluate(months, year)
  const distribution = getDistribution(cries, year)
  const topDay = getTopDay(cries, year)

  return (
    <>
      <Typography
        variant="h1"
        sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.25 }}
      >
        Cry-nalysis
        <YearMenu years={years} value={year} onChange={setYear} />
      </Typography>
      <TotalDrops {...evaluation} />
      <CryDistribution
        months={distribution}
        lastMonth={year === currentYear ? dayjs().month() : 11}
      >
        <MonthDrops {...evaluation} showYear={year === null} />
      </CryDistribution>
      <CryCalendar
        // Forgets the selected day
        key={year}
        years={year === null ? years : [year]}
        days={countDays(cries)}
      >
        {topDay && <TopDay {...topDay} showYear={year === null} />}
      </CryCalendar>
      <CryLevelChart counts={sumLevels(distribution)} />
      <CryReasonChart reasons={countReasons(cries, year)} />
      <CryTimeChart counts={countTimes(cries, year)} />
      <HappySadChart {...countHappySad(cries, year)} />
    </>
  )
}
