import * as TemporalPolyfill from '@js-temporal/polyfill'

declare global {
  // The library assumes Temporal exists globally at runtime (native or a
  // consumer-supplied polyfill). This maps that global to the polyfill's
  // published types — type-only, fully erased, zero runtime footprint.
  export import Temporal = TemporalPolyfill.Temporal
}
