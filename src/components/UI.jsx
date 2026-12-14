import React, { useState, useRef } from 'react'
import { Search, X, Table2, Globe2, Users, TrendingUp } from 'lucide-react'
import { yearLabel as yr, fmt, growth } from '../utils/data'

export function Table({ title, headers, rows }) {
  const ref = useRef()
  return (
    <>
      <button
        className="quiet"
        aria-label={'View table for ' + title}
        onClick={() => ref.current.showModal()}
      >
        <Table2 size={16} /> Table
      </button>
      <dialog ref={ref} aria-label={title}>
        <div className="dialoghead">
          <h2>{title}</h2>
          <button onClick={() => ref.current.close()} aria-label="Close table">
            <X />
          </button>
        </div>
        <table aria-label={title}>
          <thead>
            <tr>
              {headers.map((h) => (
                <th scope="col" key={h}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) =>
                  j ? (
                    <td key={j}>{c}</td>
                  ) : (
                    <th scope="row" key={j}>
                      {c}
                    </th>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </dialog>
    </>
  )
}
export function Filters({ db, s, send, select }) {
  const [query, set] = useState(''),
    [open, toggle] = useState(false)
  const matches = db.countries.filter((n) =>
    n.toLowerCase().includes(query.trim().toLowerCase()),
  )
  const search = useRef()
  function pick(n) {
    if (open) search.current?.focus()
    select(n)
    set('')
    toggle(false)
  }
  const years = db.years,
    choose = (label, current, list, fn) => (
      <select
        aria-label={label}
        value={current}
        onChange={(e) => fn(+e.target.value)}
      >
        {list.map((y) => (
          <option value={y} key={y}>
            {yr(y)}
          </option>
        ))}
      </select>
    )
  const range = (start, end) => send({ type: 'range', start, end })
  const filtered = years.filter((y) => y >= s.start && y <= s.end)
  const time = (y) => send({ type: 'year', y })
  return (
    <section aria-label="Filters" className="panel filters">
      <div>
        <div className="label">
          Compare countries{' '}
          <button className="link" onClick={() => pick('Indonesia')}>
            Focus Indonesia
          </button>
        </div>
        <div
          className="picker"
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) toggle(false)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.currentTarget.querySelector('input').focus()
              toggle(false)
            }
          }}
        >
          {s.names.map((n, i) => (
            <span className={'chip ' + (!i ? 'active' : '')} key={n}>
              <button aria-pressed={!i} onClick={() => pick(n)}>
                {n}
              </button>
              {s.names.length > 1 && (
                <button
                  aria-label={'Remove ' + n}
                  onClick={() => {
                    send({ type: 'remove', name: n })
                    search.current?.focus()
                    toggle(false)
                  }}
                >
                  <X size={14} />
                </button>
              )}
            </span>
          ))}
          <span className="sr" id="search-help">
            Type a name and press Enter for the first match. Escape closes the
            list. Up to five countries, newest first.
          </span>
          <label className="search">
            <Search size={16} />
            <input
              ref={search}
              aria-label="Search countries"
              aria-describedby="search-help"
              placeholder="Search countries"
              value={query}
              onFocus={() => toggle(true)}
              onClick={() => toggle(true)}
              onChange={(e) => {
                set(e.target.value)
                toggle(true)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Tab' && !query) toggle(false)
                if (e.key === 'Enter' && matches.length) pick(matches[0])
              }}
            />
          </label>
          <span role="status" className="sr">
            {open && query ? matches.length + ' matching countries' : ''}
          </span>
          {open && (
            <div className="options">
              {s.names.length === 5 && (
                <p>New choices replace the last of five.</p>
              )}
              {matches.length
                ? matches.map((n) => (
                    <button
                      key={n}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => pick(n)}
                    >
                      {n}
                      {s.names.includes(n) ? ' ✓' : ''}
                    </button>
                  ))
                : 'No matches'}
            </div>
          )}
        </div>
      </div>
      <div>
        <div className="label">Selected year</div>
        <div className="row timeline">
          {choose('Selected year', s.year, years, time)}
          <div className="slider">
            <input
              aria-label="Year within range"
              type="range"
              min="0"
              max={filtered.length - 1}
              value={filtered.indexOf(s.year)}
              aria-valuetext={yr(s.year)}
              onChange={(e) => time(filtered[e.target.value])}
            />
            <div>
              <span>{yr(s.start)}</span>
              <span>{yr(s.end)}</span>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="label">
          Trend range{' '}
          <button
            className="link"
            onClick={() => range(years[0], years.at(-1))}
          >
            All years
          </button>
        </div>
        <div className="row range">
          {choose(
            'Start year',
            s.start,
            years.filter((y) => y < s.end),
            (v) => range(v, s.end),
          )}{' '}
          to{' '}
          {choose(
            'End year',
            s.end,
            years.filter((y) => y > s.start),
            (v) => range(s.start, v),
          )}
        </div>
      </div>
    </section>
  )
}
function Spark({ points }) {
  const valid = points.filter((p) => p[1] != null)
  if (valid.length < 2) return null
  const vals = valid.map((p) => p[1]),
    min = Math.min(...vals),
    span = Math.max(...vals) - min || 1
  let prev = false
  const d = points
    .map(([x, y]) => {
      const cmd = prev ? 'L' : 'M'
      prev = y != null
      return prev
        ? cmd +
            ((x - points[0][0]) / (points.at(-1)[0] - points[0][0])) * 130 +
            ' ' +
            (44 - (40 * (y - min)) / span)
        : ''
    })
    .join(' ')
  return (
    <svg className="spark" aria-hidden="true" viewBox="-2 0 135 50">
      <path d={d} stroke="currentColor" strokeWidth="2.5" fill="none" />
    </svg>
  )
}
export function KPIs({ s, db }) {
  const n = s.names[0],
    v = db.value,
    rate = growth(v(n, s.start), v(n, s.year))
  const points = (name) =>
    db.years
      .filter((y) => y >= s.start && y <= s.year)
      .map((y) => [y, v(name, y)])
  return (
    <section className="cards" aria-live="polite">
      {[
        [
          Globe2,
          'World population',
          fmt(v('World', s.year)),
          yr(s.year),
          points('World'),
        ],
        [Users, n + ' population', fmt(v(n, s.year)), yr(s.year), points(n)],
        [
          TrendingUp,
          n + ' growth',
          rate == null
            ? 'N/A'
            : (rate > 0 ? '+' : '') +
              rate.toLocaleString('en-US', { maximumFractionDigits: 2 }) +
              '%',
          yr(s.start) + ' – ' + yr(s.year),
        ],
      ].map(([Icon, title, num, time, data]) => (
        <article className="panel metric" key={title}>
          <span className="tile">
            <Icon size={23} />
          </span>
          <div>
            <h2>{title}</h2>
            <strong>{num}</strong>
            <small>{time}</small>
          </div>
          {data && <Spark points={data} />}
        </article>
      ))}
    </section>
  )
}
