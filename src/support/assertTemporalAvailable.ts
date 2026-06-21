// Surfaces an actionable error instead of a bare "Temporal is not defined"
// ReferenceError thrown from somewhere deep in the call stack.
export function assertTemporalAvailable(): void {
  if (typeof Temporal === 'undefined') {
    throw new ReferenceError(
      'temporal-business-days requires the global Temporal object. ' +
        "Your environment doesn't have native Temporal support yet — " +
        'import a polyfill before using this library, e.g.:\n\n' +
        "  import '@js-temporal/polyfill'\n\n" +
        'See https://github.com/js-temporal/temporal-polyfill for details.',
    )
  }
}
