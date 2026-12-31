import { CRY_TIMES, type CryTime } from './cry'

export type TimeFormat = '12h' | '24h'
/** The hour each time of day starts. It lasts until the next one starts. */
export type StartHours = Record<CryTime, number>

export const DEFAULT_START_HOURS = Object.fromEntries(
  CRY_TIMES.map(({ value, startHour }) => [value, startHour]),
) as StartHours

/** Hours from one hour to another, across midnight if needed. */
const hoursBetween = (from: number, to: number) => (to - from + 24) % 24

export function getCryTimeAt(hour: number, startHours: StartHours): CryTime {
  // The time of day that started most recently
  return CRY_TIMES.map(({ value }) => value).reduce((latest, time) =>
    hoursBetween(startHours[time], hour) < hoursBetween(startHours[latest], hour) ? time : latest,
  )
}

export function getEndHour(time: CryTime, startHours: StartHours) {
  const index = CRY_TIMES.findIndex(({ value }) => value === time)
  return startHours[CRY_TIMES[(index + 1) % CRY_TIMES.length].value]
}

/** The start hours that keep the order of the day and leave every time at least one hour. */
export function getStartHourOptions(time: CryTime, startHours: StartHours) {
  const index = CRY_TIMES.findIndex(({ value }) => value === time)
  const previous = startHours[CRY_TIMES.at(index - 1)!.value]
  const length = hoursBetween(previous, getEndHour(time, startHours)) - 1
  return Array.from({ length }, (_, offset) => (previous + 1 + offset) % 24)
}

export function formatHour(hour: number, format: TimeFormat) {
  if (format === '24h') return `${hour}:00`
  return `${hour % 12 || 12}:00 ${hour < 12 ? 'AM' : 'PM'}`
}
