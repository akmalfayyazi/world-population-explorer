import Papa from 'papaparse'

export const regions = [
  'Africa',
  'Asia',
  'Europe',
  'North America',
  'Oceania',
  'South America',
]

export function yearLabel(year) {
  return year < 0 ? `${(-year).toLocaleString('en-US')} BCE` : String(year)
}

export function parseYear(input) {
  const match = input.trim().match(/^(-?(?:\d+|\d{1,3}(?:,\d{3})+|\d{1,3}(?:\.\d{3})+))\s*(BCE|CE|SM)?$/i)
  if (!match) return null
  const year = Number(match[1].replace(/[,.]/g, ''))
  if (!Number.isSafeInteger(year) || (year <= 0 && match[2])) return null
  return /^(BCE|SM)$/i.test(match[2] ?? '') ? -year : year
}

export function fmt(value) {
  return value == null ? 'N/A' : value.toLocaleString('en-US')
}

const compactNumber = new Intl.NumberFormat('en-US', {
  notation: 'compact',
  maximumFractionDigits: 3,
})

export function short(value) {
  return value == null ? 'N/A' : compactNumber.format(value)
}

export function growth(start, end) {
  if (start == null || start <= 0 || end == null) return null
  return ((end - start) / start) * 100
}

export function parse(csv, geo) {
  const { data, errors, meta } = Papa.parse(csv, {
    header: true,
    skipEmptyLines: 'greedy',
  })

  if (errors.length || meta.fields?.join() !== 'Entity,Code,Year,Population') {
    throw new Error('Unexpected CSV format')
  }

  const series = new Map()
  const codes = new Map()
  const years = new Set()

  for (const { Entity: name, Code: code, Year: rawYear, Population: rawPopulation } of data) {
    const year = Number(rawYear)
    const population = rawPopulation.trim() === '' ? null : Number(rawPopulation)

    if (!name.trim() || !rawYear.trim() || !Number.isSafeInteger(year)) {
      throw new Error(`Invalid record for ${name}`)
    }
    if (population !== null && (!Number.isSafeInteger(population) || population < 0)) {
      throw new Error(`Invalid population for ${name} in ${year}`)
    }

    if (!series.has(name)) series.set(name, new Map())
    const estimates = series.get(name)
    if (estimates.has(year)) throw new Error(`Duplicate year for ${name}`)
    estimates.set(year, population)
    years.add(year)

    if (/^[A-Z]{3}$/.test(code) || code === 'OWID_KOS') {
      if (codes.has(code) && codes.get(code) !== name) {
        throw new Error(`Ambiguous country code ${code}`)
      }
      codes.set(code, name)
    }
  }

  const countries = [...codes.values()].sort()
  const features = geo.features
    .filter(({ properties }) => properties.iso3 !== 'ATA')
    .map((feature) => {
      const { iso3, iso3_eh } = feature.properties
      const code = iso3 === 'KOS' ? 'OWID_KOS' : iso3_eh
      return { ...feature, name: codes.get(code), code }
    })

  return {
    countries,
    features,
    mapped: new Set(features.map(({ name }) => name).filter(Boolean)),
    value: (name, year) => series.get(name)?.get(year) ?? null,
    years: [...years].sort((a, b) => a - b),
  }
}

export function ranked(names, y, value) {
  return names
    .filter((n) => value(n, y) != null)
    .sort((a, b) => value(b, y) - value(a, y))
}
export const initial = {
  start: 1950,
  end: 2023,
  year: 2023,
  names: ['Indonesia', 'India'],
  top: 10,
  log: false,
  world: false,
}
export function change(s, a) {
  switch (a.type) {
    case 'reset':
      return initial
    case 'focus-only':
      return { ...s, names: [a.name], world: false }
    case 'select':
      return {
        ...s,
        names: [a.name, ...s.names.filter((n) => n !== a.name)].slice(0, 5),
        world: false,
      }
    case 'remove':
      return { ...s, names: s.names.filter((n) => n !== a.name) }
    case 'year':
      return {
        ...s,
        year: a.y,
        start: Math.min(s.start, a.y),
        end: Math.max(s.end, a.y),
      }
    case 'range':
      return {
        ...s,
        start: a.start,
        end: a.end,
        year: Math.max(a.start, Math.min(a.end, s.year)),
      }
    default:
      return { ...s, ...a }
  }
}
