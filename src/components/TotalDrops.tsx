import type { Evaluation } from '../cries/evaluation'
import { StatDrop, StatDropRow, StatNumber } from './StatDrop'

interface TotalDropsProps extends Evaluation {
  /**
   * Cries per day of a single month. Replaces the highest number of a month,
   * which would be the same as the total.
   */
  dayAverage: number | undefined
}

/** The key numbers. */
export function TotalDrops({ total, mostInMonth, mostInDay, dayAverage }: TotalDropsProps) {
  return (
    <StatDropRow>
      <StatDrop label={['Total', 'cries']}>
        <StatNumber>{total}</StatNumber>
      </StatDrop>
      {dayAverage === undefined && (
        <StatDrop label={['Most cries', 'a month']}>
          <StatNumber>{mostInMonth}</StatNumber>
        </StatDrop>
      )}
      <StatDrop label={['Most cries', 'a day']}>
        <StatNumber>{mostInDay}</StatNumber>
      </StatDrop>
      {dayAverage !== undefined && (
        <StatDrop label={['Average', 'a day']}>
          <StatNumber>{Math.round(dayAverage * 100) / 100}</StatNumber>
        </StatDrop>
      )}
    </StatDropRow>
  )
}
