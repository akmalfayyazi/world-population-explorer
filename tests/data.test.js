import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  parse,
  ranked,
  regions,
  yearLabel,
  parseYear,
  initial,
  change,
  growth,
} from '../src/utils/data.js'
const read = (name) => readFileSync('public/data/' + name, 'utf8')
const csv = read('population.csv'),
  geo = JSON.parse(read('countries.geojson'))
const db = parse(csv, geo),
  { value, years, countries } = db
test('actual dates, BCE and sparse observations', () => {
  assert.equal(years.length, 265)
  assert.equal(yearLabel(years[0]), '10,000 BCE')
  assert.equal(yearLabel(years[10]), '0')
  assert.equal(value('World', 0), 232268832)
  assert.equal(value('World', -9999), null)
  assert.equal(value('World', 1555), null)
  assert.equal(value('Fiji', -10000), null)
})
test('typed years preserve the supplied calendar and reject invalid notation', () => {
  for (const year of years) assert.equal(parseYear(yearLabel(year)), year)
  assert.equal(parseYear('-10000'), -10000)
  assert.equal(parseYear('2000 CE'), 2000)
  assert.equal(parseYear('0 BCE'), null)
  assert.equal(parseYear('10,00 BCE'), null)
  assert.equal(parseYear(''), null)
})
test('exact observations and rankings exclude overlapping aggregates', () => {
  assert.equal(value('World', 2023), 8091734933)
  assert.equal(value('Indonesia', 2000), 216077789)
  assert.equal(value('Indonesia', 2023), 281190068)
  assert.deepEqual(ranked(countries, 2023, value).slice(0, 3), [
    'India',
    'China',
    'United States',
  ])
  assert.equal(ranked(regions, 2023, value)[0], 'Asia')
  assert(!countries.includes('Asia (UN)'))
  assert(!countries.includes('World'))
})
test('map matches and unmatched territories', () => {
  assert(
    db.mapped.has('France') &&
      db.mapped.has('Indonesia') &&
      db.mapped.has('Kosovo'),
  )
  assert(!db.mapped.has('Tokelau') && countries.includes('Tokelau'))
  assert.equal(db.mapped.size, 173)
})
test('growth uses only valid endpoints', () => {
  assert.equal(growth(null, 1), null)
  assert.equal(growth(0, 1), null)
  assert.equal(growth(1, null), null)
  assert.equal(growth(1, 0), -100)
  assert.equal(
    growth(value('Indonesia', 1950), value('Indonesia', 2023)).toFixed(2),
    '308.71',
  )
})
test('selection, range and focus stay coordinated', () => {
  let state = change(initial, { type: 'year', y: -10000 })
  assert.equal(state.start, -10000)
  state = change(state, { type: 'range', start: 1950, end: 2000 })
  assert.equal(state.year, 1950)

  for (const name of ['Japan', 'India', 'China', 'France', 'Chile', 'Brazil']) {
    state = change(state, { type: 'select', name })
  }
  assert.deepEqual(state.names, ['Brazil', 'Chile', 'France', 'China', 'India'])
  assert.equal(change(state, { type: 'remove', name: 'Brazil' }).names[0], 'Chile')
  state = change({ ...state, names: ['Japan'] }, { type: 'remove', name: 'Japan' })
  assert.deepEqual(state.names, [])
  assert.deepEqual(change(state, { type: 'select', name: 'Fiji' }).names, ['Fiji'])
})

test('reject malformed or duplicate source rows', () => {
  const [header, row] = csv.trim().split(/\r?\n/)
  assert.throws(() => parse([header, row, row].join('\n'), geo), /Duplicate/)
  assert.throws(() => parse([header, row + 'x'].join('\n'), geo), /Invalid/)
})
