export const CRY_TIMES = [
  { value: 'morning', label: 'Morning', startHour: 5, defaultTime: '08:00' },
  { value: 'noon', label: 'Noon', startHour: 11, defaultTime: '12:00' },
  { value: 'afternoon', label: 'Afternoon', startHour: 14, defaultTime: '16:00' },
  { value: 'evening', label: 'Evening', startHour: 18, defaultTime: '20:00' },
  { value: 'night', label: 'Night', startHour: 22, defaultTime: '23:00' },
] as const

export type CryTime = (typeof CRY_TIMES)[number]['value']

export const CRY_LEVELS = [
  { value: 'teary', label: 'Teary eyes', description: 'Tears in your eyes, but none fall.' },
  { value: 'light', label: 'Light', description: 'A few tears roll down.' },
  { value: 'medium', label: 'Medium', description: 'Proper crying, tissues needed.' },
  { value: 'strong', label: 'Strong', description: 'Sobbing, no holding back.' },
] as const

export type CryLevel = (typeof CRY_LEVELS)[number]['value']

/** Used when no other reason is selected. */
export const DEFAULT_REASON = 'Others'

export interface Cry {
  id: string
  /** YYYY-MM-DD */
  date: string
  /** `null` means the time was not specified. */
  time: CryTime | null
  level: CryLevel
  happy: boolean
  reasons: string[]
  details: string
}

export function getCryTimeAt(hour: number): CryTime {
  // Hours before the first period belong to the night
  return CRY_TIMES.findLast(({ startHour }) => hour >= startHour)?.value ?? 'night'
}
