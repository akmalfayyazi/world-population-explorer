import { fmt, growth, ranked, regions, yearLabel } from './data.js'

const percent = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })
const year = (value) => yearLabel(value).replace('BCE', 'B C E')
const people = (value) => value == null ? 'population unavailable' : fmt(value) + ' people'
const rate = (value) => percent.format(value) + ' percent'

export function describePanel(panel, s, db) {
  const { value } = db
  const selected = s.names[0]
  const atYear = (name) => value(name, s.year)
  const inYear = 'In ' + year(s.year)
  const list = (names) => names.map((name) => name + ', ' + people(atYear(name)) + '.')

  switch (panel) {
    case 'filters':
      return [
        inYear + ', ' + (selected ? selected + ' is in focus.' : 'no country is selected.'),
        'Selected countries: ' + (s.names.join(', ') || 'none') + '.',
        'Trend range: ' + year(s.start) + ' to ' + year(s.end) + '.',
      ]
    case 'world':
      return describeMetric('World', s, value)
    case 'country':
      return selected ? describeMetric(selected, s, value) : ['No country is selected.']
    case 'growth': {
      if (!selected) return ['No country is selected.']
      const start = value(selected, s.start)
      const end = atYear(selected)
      const change = growth(start, end)
      return [
        selected + ', from ' + year(s.start) + ' to ' + year(s.year) + '.',
        'Starting population: ' + people(start) + '. Ending population: ' + people(end) + '.',
        change == null ? 'Percentage change unavailable.' : 'Population change: ' + rate(change) + '.',
      ]
    }
    case 'map': {
      const available = ranked(db.countries.filter((name) => db.mapped.has(name)), s.year, value)
      return [
        'Population map for ' + year(s.year) + '. Darker shades indicate larger populations.',
        available.length
          ? available[0] + ' has the largest mapped population, ' + people(atYear(available[0])) + '.'
          : 'No mapped populations are available.',
        ...s.names.map((name) => name + ', ' + people(atYear(name)) +
          (db.mapped.has(name) ? '.' : '. Map boundary unavailable.')),
        'Use country search to select a place or open the map table for all observations.',
      ]
    }
    case 'ranking': {
      const names = ranked(db.countries, s.year, value).slice(0, s.top)
      return [
        'Country ranking for ' + year(s.year) + '. ' + names.length + ' places shown.',
        ...names.map((name, index) => 'Rank ' + (index + 1) + ', ' + name + ', ' + people(atYear(name)) + '.'),
      ]
    }
    case 'regions': {
      const available = ranked(regions, s.year, value)
      const leader = available[0]
      return [
        'Population by continent in ' + year(s.year) + '.',
        leader ? leader + ' leads with ' + people(atYear(leader)) + '.' : 'No continent estimates are available.',
        ...list([...available.slice(1), ...regions.filter((name) => atYear(name) == null)]),
      ]
    }
    case 'trend':
      return describeTrend(s, db)
    default:
      return []
  }
}

function describeMetric(name, s, value) {
  const start = value(name, s.start)
  const end = value(name, s.year)
  return [
    name + ' population in ' + year(s.year) + ': ' + people(end) + '.',
    ...(s.start === s.year ? [] : ['Starting population in ' + year(s.start) + ': ' + people(start) + '.']),
  ]
}

function describeTrend(s, { value, years }) {
  const names = s.world ? ['World'] : s.names
  if (!names.length) return ['Population trends. Choose a country or switch to World.']

  const observations = names.map((name) => {
    const start = value(name, s.start)
    const end = value(name, s.end)
    return { name, start, end, change: growth(start, end) }
  })
  const comparable = observations.filter(({ change }) => change != null)
  const highest = Math.max(...comparable.map(({ change }) => change))
  const leaders = comparable.filter(({ change }) => change === highest)
  return [
    'Population trends from ' + year(s.start) + ' to ' + year(s.end) + '. ' +
      (s.log ? 'Logarithmic scale.' : 'Linear scale.'),
    ...(s.world ? [] : [
      !leaders.length ? 'Percentage growth is unavailable for the selected countries.' :
        (highest > 0 ? 'Highest percentage growth among the selected countries: ' : 'Highest percentage change among the selected countries: ') +
          leaders.map(({ name }) => name).join(', ') + ', ' + rate(highest) + '.',
    ]),
    ...observations.flatMap(({ name, start, end, change }) => {
      const points = years.filter((y) => y >= s.start && y <= s.end && value(name, y) != null)
      const peak = points.reduce((best, y) => value(name, y) > value(name, best) ? y : best, points[0])
      return [
        name + '. ' + year(s.start) + ': ' + people(start) + '. ' +
          year(s.end) + ': ' + people(end) + '.',
        'Population change: ' + (change == null ? 'unavailable' : rate(change)) + '.',
        ...(peak === undefined ? [] : ['Peak: ' + people(value(name, peak)) + ' in ' + year(peak) + '.']),
        ...(s.year === s.start || s.year === s.end ? [] : ['Selected year, ' + year(s.year) + ': ' + people(value(name, s.year)) + '.']),
      ]
    }),
  ]
}
