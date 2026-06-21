import type { Temporal } from '@js-temporal/polyfill'
import { assertTemporalAvailable } from '../support/assertTemporalAvailable'
import type { BusinessDayOptions } from '../types'
import { isBusinessDay } from './isBusinessDay'

/**
 * Counts business days from the day after `start` through `end`, inclusive.
 * Returns 0 when start and end are equal, and a negative count when end is
 * before start (the same rule mirrored backwards).
 *
 * This is the inverse of addBusinessDays: when `end` is itself a business day
 * under the same options, addBusinessDays(start, businessDaysBetween(start,
 * end)) lands back on `end`.
 */
export function businessDaysBetween(
  start: Temporal.PlainDate,
  end: Temporal.PlainDate,
  options: BusinessDayOptions = {},
): number {
  assertTemporalAvailable()

  // +1 if end is after start, -1 if before, 0 if equal — same value we step
  // and accumulate by, derived from an instance method so this stays clear of
  // the global Temporal object.
  const direction = start.until(end).sign
  if (direction === 0) return 0

  let count = 0
  let current = start

  while (!current.equals(end)) {
    current = current.add({ days: direction })
    if (isBusinessDay(current, options)) {
      count += direction
    }
  }

  return count
}
