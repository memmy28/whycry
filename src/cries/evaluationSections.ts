/** The sections of the evaluations page in their order. Each can be hidden in the settings. */
export const EVALUATION_TITLES = {
  monthly: 'Monthly Cry-Distribution',
  daily: 'Daily Cry-Distribution',
  levels: 'Cry-Levels',
  reasons: 'Cry-Reasons',
  times: 'Cry-Times',
  happySad: 'Happy-Cries vs. Sad-Cries',
} as const

export type EvaluationSection = keyof typeof EVALUATION_TITLES

export const EVALUATION_SECTIONS = Object.keys(EVALUATION_TITLES) as EvaluationSection[]
