import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import { useTheme } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import dayjs from 'dayjs'
import { useMemo, useRef, useState } from 'react'
import { CryCalendar } from '../components/CryCalendar'
import { CryDistribution } from '../components/CryDistribution'
import { CryFilterPills } from '../components/CryFilterPills'
import { CryLevelChart } from '../components/CryLevelChart'
import { CryReasonChart } from '../components/CryReasonChart'
import { CryTimeChart } from '../components/CryTimeChart'
import { FilterMenu } from '../components/FilterMenu'
import { HappySadChart } from '../components/HappySadChart'
import { MonthDrops } from '../components/MonthDrops'
import { PdfHeader } from '../components/PdfHeader'
import { ShareMenu } from '../components/ShareMenu'
import { TopDay } from '../components/TopDay'
import { TotalDrops } from '../components/TotalDrops'
import { YearMenu } from '../components/YearMenu'
import {
  countDays,
  countHappySad,
  countReasons,
  countTimes,
  evaluate,
  getDayAverage,
  getDistribution,
  getTopDay,
  sumLevels,
} from '../cries/evaluation'
import { EVALUATION_SECTIONS, type EvaluationSection } from '../cries/evaluationSections'
import {
  filterMonths,
  getMonths,
  MONTH_OPTIONS,
  NO_FILTERS,
  type CryFilters,
} from '../cries/overview'
import { useUserData } from '../cries/UserDataContext'
import { downloadImage, downloadImages } from '../evaluationImage'
import { downloadPdf, type EvaluationContent } from '../evaluationPdf'

/** Keeps the picked year when the page is refreshed, until the app is closed. */
const YEAR_KEY = 'whycry.evaluationYear'
const ALL_YEARS = 'all'

/** The year picked before, or the current one if there is none or its cries are gone. */
function getInitialYear(years: number[], currentYear: number) {
  const stored = sessionStorage.getItem(YEAR_KEY)
  if (stored === ALL_YEARS) return null
  return years.find((year) => String(year) === stored) ?? currentYear
}

/** E.g. "Alema's", or "My" without a name. */
function getOwner(name: string) {
  if (name === '') return 'My'
  return /s$/i.test(name) ? `${name}'` : `${name}'s`
}

export function EvaluationsPage() {
  const { cries, preferences } = useUserData()
  const background = useTheme().palette.secondary.main
  const pdfHeaderRef = useRef<HTMLDivElement>(null)
  /** Each child is one block of the PDF and the image. */
  const contentRef = useRef<HTMLDivElement>(null)
  const [downloadStatus, setDownloadStatus] = useState<'idle' | 'busy' | 'failed'>('idle')

  const currentYear = dayjs().year()
  const currentMonth = dayjs().month()
  // The current year can always be picked, the others only if they have cries
  const years = [...new Set([currentYear, ...cries.map(({ date }) => Number(date.slice(0, 4)))])]
    .sort((a, b) => b - a)
  const [year, setYear] = useState(() => getInitialYear(years, currentYear))
  /** At most one month, and only together with a year. The years are not used. */
  const [filters, setFilters] = useState<CryFilters>(NO_FILTERS)
  const changeFilters = (changes: Partial<CryFilters>) => setFilters({ ...filters, ...changes })

  /** Leaves out the months that are still to come. */
  const getMonthOptions = (ofYear: number) =>
    MONTH_OPTIONS.filter(({ value }) => ofYear < currentYear || value <= currentMonth)

  const changeYear = (newYear: number | null) => {
    setYear(newYear)
    sessionStorage.setItem(YEAR_KEY, String(newYear ?? ALL_YEARS))
    const options = newYear === null ? [] : getMonthOptions(newYear)
    changeFilters({
      months: filters.months.filter((month) => options.some(({ value }) => value === month)),
    })
  }

  const months = useMemo(() => getMonths(cries), [cries])

  const shownMonths = useMemo(() => filterMonths(months, filters), [months, filters])
  const shownCries = shownMonths.flatMap((month) => month.cries)

  const month = MONTH_OPTIONS.find(({ value }) => value === filters.months[0])
  /** E.g. " in 2027" or " in January 2027", empty for all years. */
  const inPeriod = year === null ? '' : ` in ${month ? `${month.label} ` : ''}${year}`
  /** No matter the other filters. */
  const periodHasCries = filterMonths(months, { ...NO_FILTERS, months: filters.months }).some(
    ({ key, cries: monthCries }) =>
      (year === null || Number(key.slice(0, 4)) === year) && monthCries.length > 0,
  )

  const evaluation = evaluate(shownMonths, year)
  const distribution = getDistribution(shownCries, year)
  const topDay = getTopDay(shownCries, year)
  const isShown = (section: EvaluationSection) =>
    !preferences.hiddenEvaluations.includes(section) &&
    // These compare the months and days of a whole year
    !(month && (section === 'monthly' || section === 'daily'))

  const pdfTitle = [getOwner(preferences.displayName), 'Cries', month?.label, year].filter((part) => part != null).join(' ')

  const handleDownload = async (download: (content: EvaluationContent) => Promise<void>) => {
    setDownloadStatus('busy')
    try {
      await download({
        header: pdfHeaderRef.current!,
        blocks: [...(contentRef.current!.children as Iterable<HTMLElement>)],
        background,
        title: pdfTitle,
        period: year === null ? '' : month ? `(${month.label.slice(0, 3)} ${year})` : String(year),
      })
      setDownloadStatus('idle')
    } catch (error) {
      console.error(error)
      setDownloadStatus('failed')
    }
  }

  return (
    <>
      <Stack direction="row" sx={{ alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <Typography
          variant="h1"
          // The gap is just small enough for the year and the share button to fit at 360px
          sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 0.75, rowGap: 1.25 }}
        >
          Cry-nalysis
          <YearMenu years={years} value={year} onChange={changeYear} />
        </Typography>
        {evaluation.total > 0 && (
          <ShareMenu
            busy={downloadStatus === 'busy'}
            onDownloadPdf={() => handleDownload(downloadPdf)}
            onDownloadImage={() => handleDownload(downloadImage)}
            // One more for the main heading with the drops below it
            imageCount={EVALUATION_SECTIONS.filter(isShown).length + 1}
            onDownloadImages={() => handleDownload(downloadImages)}
          />
        )}
      </Stack>
      {cries.length > 0 && (
        <Stack
          direction="row"
          role="group"
          aria-label="Filters"
          useFlexGap
          spacing={0.5}
          sx={{ flexWrap: 'wrap', mt: 1.5, mb: 4 }}
        >
          {year !== null && (
            <FilterMenu
              label="Month"
              options={getMonthOptions(year)}
              selected={filters.months}
              onChange={(selected) => changeFilters({ months: selected })}
              single
            />
          )}
          <CryFilterPills cries={cries} filters={filters} onChange={changeFilters} />
        </Stack>
      )}
      {downloadStatus === 'failed' && (
        <Alert severity="error" sx={{ mb: 2 }}>
          The file could not be created. Please try again.
        </Alert>
      )}
      <PdfHeader ref={pdfHeaderRef} title={pdfTitle} filters={filters} />
      <div ref={contentRef}>
        <TotalDrops
          {...evaluation}
          dayAverage={
            month && year !== null ? getDayAverage(evaluation.total, year, month.value) : undefined
          }
        />
        {evaluation.total === 0 ? (
          <Box sx={{ mt: 4, textAlign: 'center' }}>
            <Typography variant="h2" gutterBottom>
              {periodHasCries
                ? 'No matching cries'
                : month
                  ? 'Nothing to cry-nalyze'
                  : 'Nothing to cry-nalyze yet'}
            </Typography>
            <Typography>
              {periodHasCries
                ? `No cries${inPeriod} match your filters.`
                : month
                  ? `No cries logged${inPeriod}.`
                  : `No cries logged${inPeriod} yet. After your first one, you'll see here when, why and how much you cry.`}
            </Typography>
          </Box>
        ) : (
          <>
            {isShown('monthly') && (
              <CryDistribution
                months={distribution}
                lastMonth={year === currentYear ? currentMonth : 11}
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
      </div>
    </>
  )
}
