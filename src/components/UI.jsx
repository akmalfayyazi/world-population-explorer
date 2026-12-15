import React, { useEffect, useId, useState, useRef } from 'react'
import { ChevronDown, Search, X, Table2, Globe2, Users, TrendingUp } from 'lucide-react'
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
export function YearEntry({ years, year, onSelect, label = 'Type a year' }) {
  const yearInput = useRef()
  const id = useId()
  const [error, setError] = useState('')
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(-1)
  const normalize = (text) => text.replace(/[,.\s]/g, '').toLowerCase()
  const exact = parseYear(query)
  const search = normalize(query)
  const matches = years.filter((candidate) => {
    if (!search) return true
    return [yr(candidate), String(candidate), candidate < 0 ? `${-candidate} SM` : '']
      .some((text) => normalize(text).includes(search))
  })
  if (search && matches.includes(exact)) {
    matches.splice(matches.indexOf(exact), 1)
    matches.unshift(exact)
  }
  const activeId = open && matches[active] !== undefined ? `${id}-${matches[active]}` : undefined
  useEffect(() => {
    yearInput.current.value = yr(year)
    setError('')
  }, [year])
  useEffect(() => {
    if (activeId) document.getElementById(activeId)?.scrollIntoView({ block: 'nearest' })
  }, [activeId])

  function close() {
    setOpen(false)
    setQuery('')
    setActive(-1)
  }
  function applyYear(selected = parseYear(yearInput.current.value)) {
    close()
    if (!years.includes(selected)) {
      setError('Choose a year from the available options.')
      return
    }
    yearInput.current.value = yr(selected)
    setError('')
    if (selected !== year) onSelect(selected)
  }
  return (
    <form className="year-entry" onSubmit={(event) => {
        event.preventDefault()
        applyYear()
    }}>
      <input
        ref={yearInput}
        role="combobox"
        aria-label={label}
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={`${id}-options`}
        aria-activedescendant={activeId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        autoComplete="off"
        placeholder="Type or choose"
        defaultValue={yr(year)}
        onBlur={() => applyYear()}
        onChange={(event) => {
          setError('')
          setQuery(event.currentTarget.value)
          setActive(-1)
          setOpen(true)
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && open) {
            event.preventDefault()
            yearInput.current.value = yr(year)
            setError('')
            close()
          } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            setOpen(true)
            if (!matches.length) return
            const current = active < 0 ? matches.indexOf(year) : active
            const next = event.key === 'ArrowDown' ? current + 1 : current - 1
            setActive(Math.max(0, Math.min(matches.length - 1, next)))
          } else if (event.key === 'Enter' && activeId) {
            event.preventDefault()
            applyYear(matches[active])
          }
        }}
      />
      <button type="button" className="year-toggle" tabIndex={-1}
        aria-label={'Show options for ' + label} aria-expanded={open}
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => {
          yearInput.current.focus()
          if (open) close()
          else {
            setOpen(true)
            setActive(years.indexOf(year))
          }
        }}
      ><ChevronDown size={16} aria-hidden="true" /></button>
      <ul id={`${id}-options`} className="year-options" role="listbox" aria-label={label} hidden={!open}>
        {open && matches.map((candidate, index) => (
          <li key={candidate} id={`${id}-${candidate}`} role="option" aria-selected={candidate === year}
            className={index === active ? 'active' : undefined}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => applyYear(candidate)}
          >{yr(candidate)}</li>
        ))}
      </ul>
      {open && !matches.length && <small role="status">No recorded years match.</small>}
      {error && <small id={`${id}-error`} role="alert">{error}</small>}
    </form>
  )
}

export function Filters({ db, s, send, select, compare, toggleCompare, showComparison }) {
  const [query, set] = useState(''),
    [open, toggle] = useState(false)
  const matches = db.countries.filter((n) =>
    n.toLowerCase().includes(query.trim().toLowerCase()),
  )
  const search = useRef()
  function pick(n, { only = false, fromSearch = false } = {}) {
    if (open) search.current?.focus()
    if (only) send({ type: 'focus-only', name: n })
    else {
      select(n)
      if (fromSearch && s.names.some((name) => name !== n)) showComparison()
    }
    set('')
    toggle(false)
  }
  const years = db.years
  const range = (start, end) => {
    send({ type: 'range', start, end })
    if (s.names.length > 1) showComparison()
  }
  const filtered = years.filter((y) => y >= s.start && y <= s.end)
  const time = (y) => send({ type: 'year', y })
  return (
    <section aria-label="Filters" className="panel filters" tabIndex={0} data-narration="filters">
      <div>
        <div className="label">
          Compare countries{' '}
          <button className="link" data-narration-country="Indonesia" onClick={() => pick('Indonesia')}>
            Focus Indonesia
          </button>
          <button className="link" aria-pressed={compare} onClick={toggleCompare}>
            Show comparison above map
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
              <button aria-pressed={!i} data-narration-country={n} onClick={() => pick(n)}>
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
                if (e.key === 'Enter' && matches.length) pick(matches[0], { fromSearch: true })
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
                    <div className="country-option" key={n}>
                      <button data-narration-country={n} onClick={() => pick(n, { fromSearch: true })} aria-label={'Add ' + n + ' to comparison'}>
                        {n}{s.names.includes(n) ? ' ✓' : ''}
                      </button>
                      <button data-narration-country={n} onClick={() => pick(n, { only: true })} aria-label={'Focus only on ' + n}>
                        Focus only
                      </button>
                    </div>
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
          <YearEntry years={years} year={s.year} onSelect={time} label="Selected year" />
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
          <YearEntry
            label="Start year"
            year={s.start}
            years={years.filter((year) => year < s.end)}
            onSelect={(start) => range(start, s.end)}
          />
          to
          <YearEntry
            label="End year"
            year={s.end}
            years={years.filter((year) => year > s.start)}
            onSelect={(end) => range(s.start, end)}
          />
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
        [Users, n ? n + ' population' : 'Country population', fmt(v(n, s.year)), yr(s.year), points(n)],
        [
          TrendingUp,
          n ? n + ' growth' : 'Country growth',
          rate == null
            ? 'N/A'
            : (rate > 0 ? '+' : '') +
              rate.toLocaleString('en-US', { maximumFractionDigits: 2 }) +
              '%',
          yr(s.start) + ' – ' + yr(s.year),
        ],
      ].map(([Icon, title, num, time, data], index) => (
        <article className="panel metric" key={title} tabIndex={0} aria-label={title}
          data-narration={['world', 'country', 'growth'][index]}>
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
