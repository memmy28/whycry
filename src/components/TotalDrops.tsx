import type { Evaluation } from '../cries/evaluation'
import { StatDrop, StatDropRow, StatNumber } from './StatDrop'

/** The key numbers. */
export function TotalDrops({ total, mostInMonth, mostInDay }: Evaluation) {
  return (
    <StatDropRow>
      <StatDrop label={['Total', 'cries']}>
        <StatNumber>{total}</StatNumber>
      </StatDrop>
      <StatDrop label={['Most cries', 'a month']}>
        <StatNumber>{mostInMonth}</StatNumber>
      </StatDrop>
      <StatDrop label={['Most cries', 'a day']}>
        <StatNumber>{mostInDay}</StatNumber>
      </StatDrop>
    </StatDropRow>
  )
}
