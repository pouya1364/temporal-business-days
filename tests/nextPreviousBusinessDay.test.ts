import { describe, expect, it } from 'vitest'
import { nextBusinessDay, previousBusinessDay } from '../src'

describe('nextBusinessDay', () => {
  it('returns the following day from a midweek date', () => {
    const tuesday = Temporal.PlainDate.from('2026-06-23')
    expect(nextBusinessDay(tuesday).toString()).toBe('2026-06-24')
  })

  it('skips the weekend when starting on a Friday', () => {
    const friday = Temporal.PlainDate.from('2026-06-26')
    expect(nextBusinessDay(friday).toString()).toBe('2026-06-29')
  })

  it('skips a holiday that falls before the next weekday', () => {
    // Thu 2026-12-24: Fri 2026-12-25 is a holiday, then Sat/Sun, so the next
    // business day is Mon 2026-12-28.
    const christmasEve = Temporal.PlainDate.from('2026-12-24')
    const holidays = [Temporal.PlainDate.from('2026-12-25')]
    expect(nextBusinessDay(christmasEve, { holidays }).toString()).toBe('2026-12-28')
  })
})

describe('previousBusinessDay', () => {
  it('returns the preceding day from a midweek date', () => {
    const tuesday = Temporal.PlainDate.from('2026-06-23')
    expect(previousBusinessDay(tuesday).toString()).toBe('2026-06-22')
  })

  it('skips the weekend when starting on a Monday', () => {
    const monday = Temporal.PlainDate.from('2026-06-29')
    expect(previousBusinessDay(monday).toString()).toBe('2026-06-26')
  })

  it('skips a holiday that falls after the previous weekend', () => {
    // Mon 2026-12-28: stepping back over Sat/Sun lands on Fri 2026-12-25,
    // a holiday, so the previous business day is Thu 2026-12-24.
    const monday = Temporal.PlainDate.from('2026-12-28')
    const holidays = [Temporal.PlainDate.from('2026-12-25')]
    expect(previousBusinessDay(monday, { holidays }).toString()).toBe('2026-12-24')
  })
})
