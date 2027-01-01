import dayjs from 'dayjs'
import type { Cry, CryLevel, CryTime } from './cry'
import type { CryMonth } from './overview'

export interface Evaluation {
  total: number
  /** The highest number of cries in one month. */
  mostInMonth: number
  /** The highest number of cries on one day. */
  mostInDay: number
  /** Months with the most cries as YYYY-MM, oldest first. Several if they are tied, none without cries. */
  mostMonths: string[]
  /** Months with the fewest cries, which can be none at all. */
  leastMonths: string[]
  /** Cries per month, also counting months without cries. */
  monthAverage: number
}

const filterYear = (cries: Cry[], year: number | null) =>
  cries.filter(({ date }) => year === null || Number(date.slice(0, 4)) === year)

/** How many cries there are of each level. */
export type LevelCounts = Record<CryLevel, number>

/** The cries of each calendar month, in one year or in all years together (`null`). */
export function getDistribution(cries: Cry[], year: number | null): LevelCounts[] {
  const months = Array.from({ length: 12 }, () => ({ strong: 0, medium: 0, light: 0, teary: 0 }))
  for (const { date, level } of cries) {
    if (year !== null && Number(date.slice(0, 4)) !== year) continue
    months[Number(date.slice(5, 7)) - 1][level]++
  }
  return months
}

/** Adds up the levels of several months. */
export function sumLevels(months: LevelCounts[]): LevelCounts {
  const sum = { strong: 0, medium: 0, light: 0, teary: 0 }
  for (const counts of months) {
    sum.strong += counts.strong
    sum.medium += counts.medium
    sum.light += counts.light
    sum.teary += counts.teary
  }
  return sum
}

export interface HappySadCounts {
  happy: number
  sad: number
}

/** How many cries are happy-cries and how many are not, in one year or in all years (`null`). */
export function countHappySad(cries: Cry[], year: number | null): HappySadCounts {
  const shown = cries.filter(({ date }) => year === null || Number(date.slice(0, 4)) === year)
  const happy = shown.filter((cry) => cry.happy).length
  return { happy, sad: shown.length - happy }
}

/** How many cries there are on each day with cries, by YYYY-MM-DD. */
export function countDays(cries: Cry[]): Map<string, number> {
  const counts = new Map<string, number>()
  for (const { date } of cries) counts.set(date, (counts.get(date) ?? 0) + 1)
  return counts
}

/** `unknown` are the cries without a time. */
export type TimeCounts = Record<CryTime | 'unknown', number>

/** How many cries there are at each time of day, in one year or in all years (`null`). */
export function countTimes(cries: Cry[], year: number | null): TimeCounts {
  const counts = { morning: 0, noon: 0, afternoon: 0, evening: 0, night: 0, unknown: 0 }
  for (const { date, time } of cries) {
    if (year !== null && Number(date.slice(0, 4)) !== year) continue
    counts[time ?? 'unknown']++
  }
  return counts
}

export interface ReasonCount {
  reason: string
  count: number
}

/**
 * How many cries have each reason, in one year or in all years (`null`), most common first.
 * A cry with several reasons counts for each of them.
 */
export function countReasons(cries: Cry[], year: number | null): ReasonCount[] {
  const counts = new Map<string, number>()
  for (const { date, reasons } of cries) {
    if (year !== null && Number(date.slice(0, 4)) !== year) continue
    for (const reason of reasons) counts.set(reason, (counts.get(reason) ?? 0) + 1)
  }
  return [...counts]
    .map(([reason, count]) => ({ reason, count }))
    .sort((a, b) => b.count - a.count || a.reason.localeCompare(b.reason))
}

/**
 * Compares the months of one year or of all years (`null`).
 * Only knows the months it is given, see `getMonths`: from the first cry until today.
 */
export function evaluate(months: CryMonth[], year: number | null): Evaluation {
  const shown = months
    .filter(({ key }) => year === null || Number(key.slice(0, 4)) === year)
    .map(({ key, cries }) => ({ key, count: cries.length }))
    .sort((a, b) => a.key.localeCompare(b.key))

  const counts = shown.map(({ count }) => count)
  const monthsWith = (wanted: number) =>
    shown.filter(({ count }) => count === wanted).map(({ key }) => key)
  const total = counts.reduce((sum, count) => sum + count, 0)
  const mostInMonth = Math.max(0, ...counts)
  const days = countDays(filterYear(months.flatMap(({ cries }) => cries), year))

  return {
    total,
    mostInMonth,
    mostInDay: Math.max(0, ...days.values()),
    mostMonths: mostInMonth > 0 ? monthsWith(mostInMonth) : [],
    leastMonths: monthsWith(Math.min(...counts)),
    monthAverage: shown.length > 0 ? total / shown.length : 0,
  }
}

/** Cries per day of a month, 0 is January. Days that are still to come do not count. */
export function getDayAverage(total: number, year: number, month: number): number {
  const first = dayjs(new Date(year, month, 1))
  const today = dayjs()
  return total / (first.isSame(today, 'month') ? today.date() : first.daysInMonth())
}

export interface DaySummary {
  /** YYYY-MM-DD */
  date: string
  count: number
  /** Every reason of that day once. */
  reasons: string[]
}

/** The day with the most cries, or `null` if there is none or several are tied. */
export function getTopDay(cries: Cry[], year: number | null): DaySummary | null {
  const shown = filterYear(cries, year)
  const [first, second] = [...countDays(shown)].sort(([, a], [, b]) => b - a)
  if (!first || first[1] === second?.[1]) return null

  const [date, count] = first
  const reasons = shown.filter((cry) => cry.date === date).flatMap((cry) => cry.reasons)
  return { date, count, reasons: [...new Set(reasons)] }
}
