import React, { useEffect, useState, useRef } from 'react'
import { Search, X, Table2, Globe2, Users, TrendingUp } from 'lucide-react'
import { yearLabel as yr, fmt, growth, parseYear } from '../utils/data'

export function Table({ title, headers, rows, label = 'Table' }) {
  const ref = useRef()
  return (
    <>
      <button
        className="quiet"
        aria-label={'View table for ' + title}
        onClick={() => ref.current.showModal()}
      >
        <Table2 size={16} /> {label}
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

function TrendRange({ db, s, send, showTrend }) {
  const dialog = useRef()
  const [error, setError] = useState('')
  const first = db.years[0], last = db.years.at(-1)

  function apply(start, end) {
    send({ type: 'range', start, end })
    dialog.current.close()
    showTrend()
  }

  return (
    <div>
      <div className="label">Trend range</div>
      <button onClick={() => {
        const form = dialog.current.querySelector('form')
        form.reset()
        setError('')
        dialog.current.showModal()
        form.elements.start.focus()
      }}>
        {yr(s.start)} – {yr(s.end)}
        <span className="sr">, change trend range</span>
      </button>
      <dialog ref={dialog} className="range-dialog" aria-labelledby="range-heading">
        <div className="dialoghead">
          <h2 id="range-heading">Trend range</h2>
          <button aria-label="Close trend range" onClick={() => dialog.current.close()}>
            <X />
          </button>
        </div>
        <p id="range-help">
          Choose recorded years between {yr(first)} and {yr(last)}. Type BCE years
          as 10000 BCE or -10000.
        </p>
        <form onSubmit={(event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          const start = parseYear(data.get('start'))
          const end = parseYear(data.get('end'))
          if (!db.years.includes(start) || !db.years.includes(end)) {
            setError('Select a recorded start and end year from the suggestions.')
          } else if (start >= end) {
            setError('The start year must come before the end year.')
          } else {
            apply(start, end)
          }
        }}>
          <div className="row range">
            <label>Start year <input name="start" aria-label="Start year" aria-describedby="range-help" list="recorded-years" defaultValue={yr(s.start)} required /></label>
            <label>End year <input name="end" aria-label="End year" aria-describedby="range-help" list="recorded-years" defaultValue={yr(s.end)} required /></label>
          </div>
          <p role="alert">{error}</p>
          <div className="row">
            <button type="submit" className="primary">Apply range</button>
            <button type="button" onClick={() => apply(first, last)}>All years</button>
          </div>
        </form>
      </dialog>
    </div>
  )
}
export function Filters({ db, s, send, select, showTrend }) {
  const [query, set] = useState(''),
    [open, toggle] = useState(false)
  const matches = db.countries.filter((n) =>
    n.toLowerCase().includes(query.trim().toLowerCase()),
  )
  const search = useRef(), options = useRef()
  const [yearError, setYearError] = useState('')
  const yearInput = useRef()
  useEffect(() => {
    yearInput.current.value = yr(s.year)
  }, [s.year])
  function pick(n) {
    if (open) search.current?.focus()
    select(n)
    set('')
    toggle(false)
  }
  const years = db.years
  const time = (y) => {
    setYearError('')
    send({ type: 'year', y })
  }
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
              search.current.focus()
              toggle(false)
            }
            if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
            const buttons = [...(options.current?.querySelectorAll('button') ?? [])]
            if (!buttons.length || (e.target !== search.current && !buttons.includes(e.target))) return
            e.preventDefault()
            const index = buttons.indexOf(e.target)
            if (index < 0) {
              const first = e.key === 'ArrowDown' ? buttons[0] : buttons.at(-1)
              first.focus()
            } else if (e.key === 'ArrowUp') {
              (buttons[index - 1] ?? search.current).focus()
            } else {
              buttons[index + 1]?.focus()
            }
          }}
        >
          {s.names.map((n, i) => (
            <span className={'chip ' + (!i ? 'active' : '')} key={n}>
              <button aria-pressed={!i} onClick={() => pick(n)}>
                {n}
              </button>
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
            </span>
          ))}
          <span className="sr" id="search-help">
            Type a name and press Enter for the first match. Use the arrow keys
            to browse matches. Escape closes the list. Up to five countries,
            newest first.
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
            <div className="options" ref={options}>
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
        {s.names[0] && (
          <Table
            title={s.names[0] + ' · ' + yr(s.year)}
            label={s.names[0] + ' data'}
            headers={['Year', 'People']}
            rows={[[yr(s.year), fmt(db.value(s.names[0], s.year))]]}
          />
        )}
      </div>
      <div>
        <div className="label">Selected year</div>
        <div className="row timeline">
          <select aria-label="Selected year" value={s.year} onChange={(e) => time(+e.target.value)}>
            {years.map((year) => <option key={year} value={year}>{yr(year)}</option>)}
          </select>
          <div className="slider">
            <input
              aria-label="Year slider"
              type="range"
              min="0"
              max={years.length - 1}
              value={years.indexOf(s.year)}
              aria-valuetext={yr(s.year)}
              onChange={(e) => time(years[e.target.value])}
            />
            <div>
              <span>{yr(years[0])}</span>
              <span>{yr(years.at(-1))}</span>
            </div>
          </div>
        </div>
        <form className="row year-entry" onSubmit={(event) => {
          event.preventDefault()
          const year = parseYear(new FormData(event.currentTarget).get('year'))
          if (years.includes(year)) time(year)
          else setYearError('Choose a recorded year, for example 2000 or 10,000 BCE.')
        }}>
          <input ref={yearInput} aria-label="Type a year" name="year" list="recorded-years" placeholder="Type a year" defaultValue={yr(s.year)} required />
          <button type="submit">Go</button>
        </form>
        <span role="alert">{yearError}</span>
        <datalist id="recorded-years">
          {years.map((year) => <option key={year} value={yr(year)} />)}
        </datalist>
      </div>
      <TrendRange db={db} s={s} send={send} showTrend={showTrend} />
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
  const metrics = [[Globe2, 'World population', fmt(v('World', s.year)), yr(s.year), points('World')]]
  if (n) {
    const percentage = rate == null
      ? 'N/A'
      : (rate > 0 ? '+' : '') + rate.toLocaleString('en-US', { maximumFractionDigits: 2 }) + '%'
    metrics.push(
      [Users, n + ' population', fmt(v(n, s.year)), yr(s.year), points(n)],
      [TrendingUp, n + ' growth', percentage, yr(s.start) + ' – ' + yr(s.year)],
    )
  }
  return (
    <section className="cards" aria-live="polite">
      {metrics.map(([Icon, title, num, time, data]) => (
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
