import { fmt, growth, ranked, regions, yearLabel } from './data.js'

const percent = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })
const people = (value) => value == null ? 'no population estimate' : `${fmt(value)} people`
const population = (db, name, year) => `${name}, ${people(db.value(name, year))}`

export function narratePanel(panel, s, db) {
  const year = yearLabel(s.year)
  const start = yearLabel(s.start)
  const end = yearLabel(s.end)
  const focus = s.names[0]
  const rate = (name, to) => growth(db.value(name, s.start), db.value(name, to))
  const atYear = (name) => population(db, name, s.year)
  const focused = focus ? `In focus, ${atYear(focus)}.` : 'No country selected.'

  switch (panel) {
    case 'filters':
      return [`Filters. Selected year ${year}. Trend range ${start} to ${end}.`,
        focused, s.names.length > 1 ? `Also comparing ${s.names.slice(1).join(', ')}.` : '']
    case 'world':
      return [`World population in ${year}. ${atYear('World')}.`]
    case 'country':
      return [`Country population in ${year}. ${focused}`]
    case 'growth': {
      const change = rate(focus, s.year)
      return [`Focused country growth from ${start} to ${year}.`,
        change == null ? `${focus ?? 'No country selected'}. Growth unavailable.`
          : `${focus}, ${percent.format(change)} percent change, from ${people(db.value(focus, s.start))} to ${people(db.value(focus, s.year))}.`]
    }
    case 'map': {
      const mapped = ranked([...db.mapped], s.year, db.value)
      return [`Population map for ${year}. ${mapped.length} mapped places have estimates. Darker shades mean more people.`,
        mapped.length ? `Most populous on the map, ${atYear(mapped[0])}.` : '',
        focused, focus && !db.mapped.has(focus) ? 'The focused country has no outline on this map.' : '',
        'Use country search or the ranking to change the focused country. The map table includes exact counts.']
    }
    case 'ranking': {
      const names = ranked(db.countries, s.year, db.value).slice(0, s.top)
      return [`Country ranking for ${year}. Showing ${names.length} of the top ${s.top} places.`,
        ...names.map((name, i) => `Rank ${i + 1}. ${atYear(name)}.`)]
    }
    case 'regions': {
      const names = ranked(regions, s.year, db.value)
      return [`Population by continent in ${year}.`,
        names.length ? `Most populous continent, ${atYear(names[0])}.` : 'No continent estimates.',
        ...names.slice(1).map((name) => `${atYear(name)}.`),
        ...regions.filter((name) => db.value(name, s.year) == null).map((name) => `${atYear(name)}.`)]
    }
    case 'trend': {
      const names = s.world ? ['World'] : s.names
      const changes = names.map((name) => ({ name, change: rate(name, s.end) }))
      const comparable = changes.filter(({ change }) => change != null)
      const largest = Math.max(...comparable.map(({ change }) => change))
      const leaders = comparable.filter(({ change }) => change === largest).map(({ name }) => name)
      return [`Population trends from ${start} to ${end}. ${s.log ? 'Logarithmic' : 'Linear'} scale. Selected year ${year}.`,
        !names.length ? 'Search for a country or choose World.' : '',
        !s.world && leaders.length
          ? `${largest > 0 ? 'Largest percentage growth among displayed countries' : 'Highest percentage change among displayed countries'}, ${leaders.join(' and ')}, ${percent.format(largest)} percent.` : '',
        ...changes.flatMap(({ name, change }) => [
          `${name}. In ${start}, ${people(db.value(name, s.start))}. In ${end}, ${people(db.value(name, s.end))}.`,
          change == null ? 'Percentage change unavailable at these endpoints.' : `${percent.format(change)} percent change over the trend range.`,
          s.year !== s.start && s.year !== s.end ? `In ${year}, ${people(db.value(name, s.year))}.` : '',
        ])]
    }
    default:
      return []
  }
}
