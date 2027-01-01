import type { Cry, CryLevel, CryTime } from './cry'
import type { CryMonth } from './overview'

export interface Evaluation {
  total: number
  /** Months with the most cries as YYYY-MM, oldest first. Several if they are tied, none without cries. */
  most: string[]
  /** Months with the fewest cries, which can be none at all. */
  least: string[]
}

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
  const highest = Math.max(0, ...counts)

  return {
    total: counts.reduce((sum, count) => sum + count, 0),
    most: highest > 0 ? monthsWith(highest) : [],
    least: monthsWith(Math.min(...counts)),
  }
}
