'use strict'

// The fork against content-type 2.1.0 on the same inputs (those of 2.1.0's
// src/index.bench.ts): operations per second for each, and the ratio. Run
// with `npm run bench`. CI writes the table to the job summary.

const assert = require('node:assert')
const fs = require('node:fs')
const { Bench } = require('tinybench')
const fork = require('..')
const reference = require('content-type-2.1.0')

const PARAMS_HEADER = 'application/json; charset=utf-8; foo=bar; version=1'
const inputs = {
  'parse: basic': ['parse', 'text/html'],
  'parse: simple parameters': ['parse', PARAMS_HEADER],
  'parse: simple parameters (parameters: false)': ['parse', PARAMS_HEADER, { parameters: false }],
  'parse: quoted and escaped parameters': ['parse', 'text/plain; filename="report\\"-2026.csv"; foo=bar; version=1'],
  'parse: OWS-heavy parameters': ['parse', 'application/json; \t  charset = utf-8 ;\t foo = bar ; version = 1'],
  'parse: many parameters': ['parse', 'application/json; a=1; b=2; c=3; d=4; e=5; f=6; g=7; h=8; i=9; j=10'],
  'parse: escape-heavy quoted parameters': [
    'parse',
    'text/plain; filename="quarterly\\\\report\\"-2026.csv"; path="C:\\\\temp\\\\files"; note="a\\\\b\\\\c\\\\d"; version=1'
  ],
  'format: basic': ['format', { type: 'text/html' }],
  'format: simple parameters': [
    'format',
    { type: 'application/json', parameters: { charset: 'utf-8', profile: 'urn:example:v1', version: '1' } }
  ],
  'format: quoted and escaped parameters': [
    'format',
    { type: 'text/plain', parameters: { filename: 'report"-2026.csv', foo: 'test=bar', q: '0.9' } }
  ]
}

async function main() {
  const rows = []
  for (const [name, [fn, ...args]] of Object.entries(inputs)) {
    const ours = fork[fn]
    const ref = reference[fn]
    assert.strictEqual(JSON.stringify(ours(...args)), JSON.stringify(ref(...args)), 'different result for ' + name)
    const bench = new Bench({ time: Number(process.env.BENCH_TIME_MS) || 500 })
    bench.add('2.1.0', () => ref(...args))
    bench.add('fork', () => ours(...args))
    await bench.run()
    const [refOps, forkOps] = bench.tasks.map((t) => t.result.throughput.mean)
    rows.push('| ' + name + ' | ' + fmt(refOps) + ' | ' + fmt(forkOps) + ' | ' + (forkOps / refOps).toFixed(2) + 'x |')
  }
  const table = ['| Input | 2.1.0 (ops/s) | fork (ops/s) | fork / 2.1.0 |', '|---|---:|---:|---:|']
    .concat(rows)
    .join('\n')
  console.log('Node.js ' + process.version + '\n\n' + table)
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '### Benchmark, Node.js ' + process.version + '\n\n' + table + '\n'
    )
  }
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

main()
