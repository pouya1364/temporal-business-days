// Node has no native Temporal yet, and importing the polyfill doesn't patch
// globals on its own, so install it onto globalThis for the test run.
import { Temporal } from '@js-temporal/polyfill'

globalThis.Temporal = Temporal
