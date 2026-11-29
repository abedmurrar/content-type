# 2.1.1-fork.0 / unreleased

- Fork of content-type 2.1.0 (jshttp/content-type, by Douglas Christopher
  Wilson and contributors) at abedmurrar/content-type, with the same results
  and the same errors
- Strict TypeScript in `src/`, compiled by tsc to CommonJS `index.js`
  (`module.exports`, with 2.1.0's `__esModule` marker and key order), and a
  hand-written `index.d.ts` in the shape of 2.1.0's own declarations
- No `any`: the null-prototype `parameters` constructor is typed as building
  a `Record<string, string>`
- Requires Node.js 22 or newer
- `parse` throws a TypeError when `options.start` isn't a whole number from
  0 (`undefined` and `null` still mean 0). 2.1.0 never returned on
  `-Infinity`, and gave wrong results for the others: a fractional or `NaN`
  `index`, or a `type` cut from the end of the header for a negative start
- No `var` (Biome's `noVar` rule)
- Tests: 2.1.0's vitest suite on `node:test`, plus a property test against
  content-type 2.1.0
- CI: Node.js 22, 24 and 26 on Linux and Windows, 100% coverage, lint,
  types, and a tinybench benchmark against 2.1.0
- Tooling: Biome, TypeScript 7; `@borderless/ts-scripts`, vitest, and the
  CodeQL and Scorecard workflows are gone

# 2.1.0 / 2026-08-13 and 2.0.0 / 2026-05-11

- Upstream's notes for these are its GitHub releases, not this file:
  https://github.com/jshttp/content-type/releases/tag/v2.1.0 and
  https://github.com/jshttp/content-type/releases/tag/v2.0.0

# 1.0.5 / 2023-01-29

- perf: skip value escaping when unnecessary

# 1.0.4 / 2017-09-11

- perf: skip parameter parsing when no parameters

# 1.0.3 / 2017-09-10

- perf: remove argument reassignment

# 1.0.2 / 2016-05-09

- perf: enable strict mode

# 1.0.1 / 2015-02-13

- Improve missing `Content-Type` header error message

# 1.0.0 / 2015-02-01

- Initial implementation, derived from `media-typer@0.3.0`
