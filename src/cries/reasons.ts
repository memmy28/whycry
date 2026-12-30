import { DEFAULT_REASON, type Cry } from './cry'

/** Finds a reason regardless of upper and lower case. */
export function findReason(reasons: string[], reason: string) {
  return reasons.find((other) => other.toLowerCase() === reason.toLowerCase())
}

/** "Others" plus every reason used so far. */
export function getKnownReasons(cries: Cry[]) {
  return [...new Set([DEFAULT_REASON, ...cries.flatMap((cry) => cry.reasons)])]
}

/** "Others" only stands on its own: it makes way for a specific reason and vice versa. */
export function addReason(selected: string[], input: string, known: string[]) {
  const text = input.trim()
  if (text === '' || findReason(selected, text)) return selected
  const reason = findReason(known, text) ?? text
  if (reason === DEFAULT_REASON) return [DEFAULT_REASON]
  return [...selected.filter((other) => other !== DEFAULT_REASON), reason]
}
