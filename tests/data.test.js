import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  parse,
  ranked,
  regions,
  yearLabel,
  initial,
  change,
  growth,
} from '../src/utils/data.js'
import { describePanel } from '../src/utils/narration.js'
const read = (name) => readFileSync('public/data/' + name, 'utf8')
const csv = read('population.csv'),
  geo = JSON.parse(read('countries.geojson'))
const db = parse(csv, geo),
  { value, years, countries } = db

test('sound summaries use exact data for every dashboard panel', () => {
  const speech = (panel, state = initial) => describePanel(panel, state, db).join(' ')
  assert.match(speech('filters'), /Indonesia is in focus/)
  assert.match(speech('world'), /8,091,734,933 people/)
  assert.match(speech('country'), /281,190,068 people/)
  assert.match(speech('growth'), /308.71 percent/)
  assert.match(speech('map'), /India has the largest mapped population, 1,438,069,597 people/)
  assert.match(speech('ranking', { ...initial, top: 5 }), /Rank 5, Pakistan, 247,504,505 people/)
  assert.doesNotMatch(speech('ranking', { ...initial, top: 5 }), /Rank 6/)
  assert.match(speech('regions'), /Asia leads with 4,776,659,631 people/)
  assert.match(speech('trend'), /Highest percentage growth among the selected countries: India, 315\.29 percent/)
  assert.match(speech('trend', { ...initial, world: true }), /World.*8,091,734,933 people/)
  assert.match(speech('trend', { ...initial, names: [] }), /Choose a country/)
  assert.match(speech('growth', { ...initial, names: ['Fiji'], start: -10000 }), /Percentage change unavailable/)
  assert.match(speech('country', { ...initial, year: 2000 }), /216,077,789 people/)
})
test('actual dates, BCE and sparse observations', () => {
  assert.equal(years.length, 265)
  assert.equal(yearLabel(years[0]), '10,000 BCE')
  assert.equal(yearLabel(years[10]), '0')
  assert.equal(value('World', 0), 232268832)
  assert.equal(value('World', -9999), null)
  assert.equal(value('World', 1555), null)
  assert.equal(value('Fiji', -10000), null)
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
})

test('reject malformed or duplicate source rows', () => {
  const [header, row] = csv.trim().split(/\r?\n/)
  assert.throws(() => parse([header, row, row].join('\n'), geo), /Duplicate/)
  assert.throws(() => parse([header, row + 'x'].join('\n'), geo), /Invalid/)
})
