import type { HappySadCounts } from '../cries/evaluation'
import { EVALUATION_TITLES } from '../cries/evaluationSections'
import { PieChart } from './PieChart'

/** A pie of happy-cries and all other cries. */
export function HappySadChart({ happy, sad }: HappySadCounts) {
  return (
    <PieChart
      id="happy-sad-chart"
      title={EVALUATION_TITLES.happySad}
      slices={[
        { label: 'Happy', count: happy, color: ({ palette }) => palette.secondary.main },
        { label: 'Sad', count: sad, color: ({ palette }) => palette.primary.main },
      ]}
    />
  )
}
