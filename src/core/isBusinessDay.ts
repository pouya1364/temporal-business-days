import type { Temporal } from '@js-temporal/polyfill'
import { assertTemporalAvailable } from '../support/assertTemporalAvailable'
import type { BusinessDayOptions, HolidayCheck } from '../types'

const DEFAULT_WEEKEND = [6, 7] as const

export function isBusinessDay(date: Temporal.PlainDate, options: BusinessDayOptions = {}): boolean {
  assertTemporalAvailable()

  const weekend = options.weekend ?? DEFAULT_WEEKEND
  if ((weekend as readonly number[]).includes(date.dayOfWeek)) {
    return false
  }

  return !matchesHoliday(date, options.holidays)
}

function matchesHoliday(date: Temporal.PlainDate, holidays?: HolidayCheck): boolean {
  if (!holidays) return false
  if (typeof holidays === 'function') return holidays(date)
  return holidays.some((holiday) => holiday.equals(date))
}
