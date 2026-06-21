import type { Temporal } from '@js-temporal/polyfill'
import { assertTemporalAvailable } from '../support/assertTemporalAvailable'
import type { BusinessDayOptions } from '../types'
import { isBusinessDay } from './isBusinessDay'

/** The nearest business day strictly after `date`. */
export function nextBusinessDay(
  date: Temporal.PlainDate,
  options: BusinessDayOptions = {},
): Temporal.PlainDate {
  assertTemporalAvailable()
  let current = date.add({ days: 1 })
  while (!isBusinessDay(current, options)) {
    current = current.add({ days: 1 })
  }
  return current
}

/** The nearest business day strictly before `date`. */
export function previousBusinessDay(
  date: Temporal.PlainDate,
  options: BusinessDayOptions = {},
): Temporal.PlainDate {
  assertTemporalAvailable()
  let current = date.subtract({ days: 1 })
  while (!isBusinessDay(current, options)) {
    current = current.subtract({ days: 1 })
  }
  return current
}
