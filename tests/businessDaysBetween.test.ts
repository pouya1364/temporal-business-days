import { describe, expect, it } from 'vitest'
import { addBusinessDays, businessDaysBetween } from '../src'

describe('businessDaysBetween', () => {
  it('returns 0 when start and end are the same date', () => {
    const monday = Temporal.PlainDate.from('2026-06-22')
    expect(businessDaysBetween(monday, monday)).toBe(0)
  })

  it('counts a small known range by hand', () => {
    // Mon 2026-06-22 -> Fri 2026-06-26: the day after Monday through Friday
    // is Tue, Wed, Thu, Fri = 4 business days.
    const monday = Temporal.PlainDate.from('2026-06-22')
    const friday = Temporal.PlainDate.from('2026-06-26')
    expect(businessDaysBetween(monday, friday)).toBe(4)
  })

  it('skips weekends inside the range', () => {
    // Fri 2026-06-26 -> Wed 2026-07-01: Sat/Sun are skipped, leaving
    // Mon, Tue, Wed = 3 business days.
    const friday = Temporal.PlainDate.from('2026-06-26')
    const wednesday = Temporal.PlainDate.from('2026-07-01')
    expect(businessDaysBetween(friday, wednesday)).toBe(3)
  })

  it('returns a negative count when end is before start', () => {
    const monday = Temporal.PlainDate.from('2026-06-22')
    const friday = Temporal.PlainDate.from('2026-06-26')
    expect(businessDaysBetween(friday, monday)).toBe(-4)
  })

  it('is the inverse of addBusinessDays for a business-day endpoint', () => {
    const start = Temporal.PlainDate.from('2026-06-22') // Monday
    const end = Temporal.PlainDate.from('2026-07-01') // Wednesday, a business day

    const count = businessDaysBetween(start, end)
    expect(addBusinessDays(start, count).equals(end)).toBe(true)

    // The same relationship holds in the negative direction.
    const backCount = businessDaysBetween(end, start)
    expect(addBusinessDays(end, backCount).equals(start)).toBe(true)
  })
})
