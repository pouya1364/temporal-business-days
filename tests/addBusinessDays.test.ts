import { describe, expect, it } from 'vitest'
import { addBusinessDays } from '../src'

describe('addBusinessDays', () => {
  it('skips the weekend when crossing a Friday boundary', () => {
    const friday = Temporal.PlainDate.from('2026-06-26')
    const result = addBusinessDays(friday, 1)
    // Monday, not Saturday.
    expect(result.toString()).toBe('2026-06-29')
    expect(result.dayOfWeek).toBe(1)
  })

  it('crosses a year boundary, skipping the New Year weekend', () => {
    // Thu 2026-12-31 -> Fri 2027-01-01 (1) -> Mon 2027-01-04 (2),
    // stepping over Sat/Sun 2027-01-02..03.
    const lastDay = Temporal.PlainDate.from('2026-12-31')
    expect(addBusinessDays(lastDay, 2).toString()).toBe('2027-01-04')
  })

  it('crosses the leap day in a leap-year February', () => {
    const febStart = Temporal.PlainDate.from('2028-02-01')
    expect(febStart.inLeapYear).toBe(true)
    expect(febStart.daysInMonth).toBe(29)

    // Mon 2028-02-28 -> Tue 2028-02-29 (1) -> Wed 2028-03-01 (2).
    const monday = Temporal.PlainDate.from('2028-02-28')
    expect(addBusinessDays(monday, 2).toString()).toBe('2028-03-01')
  })

  it('subtracts business days for negative input', () => {
    const monday = Temporal.PlainDate.from('2026-06-29')
    const result = addBusinessDays(monday, -1)
    expect(result.toString()).toBe('2026-06-26')
    expect(result.dayOfWeek).toBe(5)
  })

  it('returns the same date unchanged for days = 0', () => {
    const monday = Temporal.PlainDate.from('2026-06-29')
    expect(addBusinessDays(monday, 0).toString()).toBe('2026-06-29')

    // Even a weekend start is returned untouched, since the loop never runs.
    const saturday = Temporal.PlainDate.from('2026-06-27')
    expect(addBusinessDays(saturday, 0).toString()).toBe('2026-06-27')
  })

  it('throws RangeError for a non-integer day count', () => {
    const monday = Temporal.PlainDate.from('2026-06-29')
    expect(() => addBusinessDays(monday, 1.5)).toThrow(RangeError)
  })
})
