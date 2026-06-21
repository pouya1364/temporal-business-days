import { describe, expect, it } from 'vitest'
import { isBusinessDay } from '../src'

describe('isBusinessDay', () => {
  it('returns true for a weekday with default options', () => {
    const monday = Temporal.PlainDate.from('2026-06-22')
    expect(isBusinessDay(monday)).toBe(true)
  })

  it('returns false for Saturday and Sunday by default', () => {
    const saturday = Temporal.PlainDate.from('2026-06-27')
    const sunday = Temporal.PlainDate.from('2026-06-28')
    expect(isBusinessDay(saturday)).toBe(false)
    expect(isBusinessDay(sunday)).toBe(false)
  })

  it('respects a custom weekend definition', () => {
    const friday = Temporal.PlainDate.from('2026-06-26')
    expect(isBusinessDay(friday, { weekend: [5, 6] })).toBe(false)
    // Still a working day under the default Mon-Fri rule.
    expect(isBusinessDay(friday)).toBe(true)
  })

  it('treats an explicit holiday list as a non-business-day', () => {
    const christmas = Temporal.PlainDate.from('2026-12-25') // a Friday
    expect(isBusinessDay(christmas)).toBe(true)
    expect(isBusinessDay(christmas, { holidays: [christmas] })).toBe(false)
  })

  it('only matches the dates actually in the holiday list', () => {
    const christmas = Temporal.PlainDate.from('2026-12-25')
    const otherWeekday = Temporal.PlainDate.from('2026-06-22')
    expect(isBusinessDay(otherWeekday, { holidays: [christmas] })).toBe(true)
  })

  it('supports a holiday predicate function', () => {
    const friday = Temporal.PlainDate.from('2026-07-03') // a weekday, so the
    const isThirdOfJuly = (d: Temporal.PlainDate) => d.month === 7 && d.day === 3
    expect(isBusinessDay(friday)).toBe(true) // predicate is what flips it
    expect(isBusinessDay(friday, { holidays: isThirdOfJuly })).toBe(false)
  })
})
