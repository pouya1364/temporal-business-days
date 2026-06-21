import type { Temporal } from '@js-temporal/polyfill'

// 1 = Monday ... 7 = Sunday, matching Temporal.PlainDate.dayOfWeek.
export type WeekendDay = 1 | 2 | 3 | 4 | 5 | 6 | 7

// A static list of dates, or a predicate so callers can plug in a
// region-aware holiday source instead of materializing every date.
export type HolidayCheck = Temporal.PlainDate[] | ((date: Temporal.PlainDate) => boolean)

export interface BusinessDayOptions {
  /** Days treated as non-working. Defaults to [6, 7] (Sat, Sun). */
  weekend?: WeekendDay[]
  /** Dates to skip on top of weekends. Defaults to none. */
  holidays?: HolidayCheck
}
