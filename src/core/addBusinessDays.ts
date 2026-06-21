import type { Temporal } from '@js-temporal/polyfill'
import { assertTemporalAvailable } from '../support/assertTemporalAvailable'
import type { BusinessDayOptions } from '../types'
import { isBusinessDay } from './isBusinessDay'

/**
 * Adds (or, for negative `days`, subtracts) business days, skipping weekends
 * and configured holidays. The starting date is never counted regardless of
 * whether it's itself a business day: addBusinessDays(friday, 1) lands on the
 * following Monday, and addBusinessDays(saturday, 1) on the next business day
 * after that Saturday. With days = 0 the date is returned unchanged.
 */
export function addBusinessDays(
  date: Temporal.PlainDate,
  days: number,
  options: BusinessDayOptions = {},
): Temporal.PlainDate {
  assertTemporalAvailable()

  if (!Number.isInteger(days)) {
    throw new RangeError('days must be an integer.')
  }

  const direction = days >= 0 ? 1 : -1
  let remaining = Math.abs(days)
  let current = date

  while (remaining > 0) {
    current = current.add({ days: direction })
    if (isBusinessDay(current, options)) {
      remaining--
    }
  }

  return current
}
