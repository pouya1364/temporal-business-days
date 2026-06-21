# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-06-22

Initial release.

Business-day math built natively on the Temporal API, operating on
`Temporal.PlainDate` rather than wrapping the legacy `Date` object. The package
assumes a global `Temporal` is available (native or polyfilled by the consumer)
and ships no runtime dependencies.

### Added

- `isBusinessDay` — whether a date is a working day under the given options.
- `addBusinessDays` — move a date forward or backward by a number of business
  days, skipping weekends and holidays.
- `businessDaysBetween` — count business days across a range, signed by
  direction; the inverse of `addBusinessDays`.
- `nextBusinessDay` / `previousBusinessDay` — the nearest working day strictly
  after or before a date.
- Shared `BusinessDayOptions` with a configurable `weekend` and `holidays` as
  either an explicit date list or a predicate function.
