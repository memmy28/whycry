import dayjs from 'dayjs'
import { CRY_TIMES, type Cry, type CryLevel } from './cry'

/** An empty list means that everything is shown. */
export interface CryFilters {
  years: number[]
  /** 0 is January. */
  months: number[]
  reasons: string[]
  levels: CryLevel[]
  excludeHappy: boolean
}

export const NO_FILTERS: CryFilters = {
  years: [],
  months: [],
  reasons: [],
  levels: [],
  excludeHappy: false,
}

export const hasFilters = ({ excludeHappy, ...lists }: CryFilters) =>
  excludeHappy || Object.values(lists).some((selected) => selected.length > 0)

export const MONTH_OPTIONS = Array.from({ length: 12 }, (_, month) => ({
  value: month,
  label: dayjs(new Date(2000, month, 1)).format('MMMM'),
}))

export interface CryMonth {
  /** YYYY-MM */
  key: string
  cries: Cry[]
}

const includes = <T>(selected: T[], value: T) => selected.length === 0 || selected.includes(value)

const timeIndex = ({ time }: Cry) => CRY_TIMES.findIndex(({ value }) => value === time)

const byNewest = (a: Cry, b: Cry) => b.date.localeCompare(a.date) || timeIndex(b) - timeIndex(a)

/** Every month from the first cry until today, newest first, including months without cries. */
export function getMonths(cries: Cry[]): CryMonth[] {
  if (cries.length === 0) return []
  const sorted = cries.toSorted(byNewest)
  const first = sorted[sorted.length - 1].date.slice(0, 7)
  const newest = sorted[0].date.slice(0, 7)
  const today = dayjs().format('YYYY-MM')

  const months: CryMonth[] = []
  let month = dayjs(`${newest > today ? newest : today}-01`)
  while (month.format('YYYY-MM') >= first) {
    const key = month.format('YYYY-MM')
    months.push({ key, cries: sorted.filter(({ date }) => date.startsWith(key)) })
    month = month.subtract(1, 'month')
  }
  return months
}

/** Year and month decide which months are shown, the other filters which cries are in them. */
export function filterMonths(months: CryMonth[], filters: CryFilters): CryMonth[] {
  return months
    .filter(({ key }) => {
      const month = dayjs(`${key}-01`)
      return includes(filters.years, month.year()) && includes(filters.months, month.month())
    })
    .map(({ key, cries }) => ({
      key,
      cries: cries.filter(
        ({ reasons, level, happy }) =>
          (filters.reasons.length === 0 || reasons.some((r) => filters.reasons.includes(r))) &&
          includes(filters.levels, level) &&
          !(filters.excludeHappy && happy),
      ),
    }))
}
