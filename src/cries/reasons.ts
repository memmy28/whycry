import { DEFAULT_REASON, type Cry } from './cry'

export const MAX_REASON_LENGTH = 40

/** Finds a reason regardless of upper and lower case. */
export function findReason(reasons: string[], reason: string) {
  return reasons.find((other) => other.toLowerCase() === reason.toLowerCase())
}

/** "Others", every reason used so far and the labels added in the settings. */
export function getKnownReasons(cries: Cry[], reasonLabels: string[]) {
  return [...new Set([DEFAULT_REASON, ...cries.flatMap((cry) => cry.reasons), ...reasonLabels])]
}

/** Swaps a reason of a cry for another one, without duplicates. */
export function replaceReason(reasons: string[], reason: string, replacement: string) {
  // "Others" only stands on its own, so it is not added next to other reasons
  if (replacement === DEFAULT_REASON) {
    const remaining = reasons.filter((other) => other !== reason)
    return remaining.length > 0 ? remaining : [DEFAULT_REASON]
  }
  return [...new Set(reasons.map((other) => (other === reason ? replacement : other)))]
}

/** "Others" only stands on its own: it makes way for a specific reason and vice versa. */
export function addReason(selected: string[], input: string, known: string[]) {
  const text = input.trim()
  if (text === '' || findReason(selected, text)) return selected
  const reason = findReason(known, text) ?? text
  if (reason === DEFAULT_REASON) return [DEFAULT_REASON]
  return [...selected.filter((other) => other !== DEFAULT_REASON), reason]
}
