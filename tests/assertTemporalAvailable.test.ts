import { afterEach, describe, expect, it } from 'vitest'
import { assertTemporalAvailable } from '../src/support/assertTemporalAvailable'

describe('assertTemporalAvailable', () => {
  const original = globalThis.Temporal

  afterEach(() => {
    globalThis.Temporal = original
  })

  it('passes silently when Temporal is present', () => {
    expect(() => assertTemporalAvailable()).not.toThrow()
  })

  it('throws a ReferenceError when Temporal is missing', () => {
    // @ts-expect-error — deliberately removing the global to exercise the guard
    globalThis.Temporal = undefined
    expect(() => assertTemporalAvailable()).toThrow(ReferenceError)
  })

  it('names the polyfill in the error message', () => {
    // @ts-expect-error — see above
    globalThis.Temporal = undefined
    expect(() => assertTemporalAvailable()).toThrow(/@js-temporal\/polyfill/)
  })
})
