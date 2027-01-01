import type { LevelCounts } from '../cries/evaluation'
import { CHART_LEVELS } from './levelColors'
import { PieChart } from './PieChart'

/** A pie of the cry levels, clockwise from the strongest to the weakest. */
export function CryLevelChart({ counts }: { counts: LevelCounts }) {
  return (
    <PieChart
      id="cry-level-chart"
      title="Cry-Levels"
      slices={CHART_LEVELS.map(({ value, label, color }) => ({
        label,
        count: counts[value],
        color,
      }))}
    />
  )
}
