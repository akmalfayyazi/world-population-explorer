import React, { useState, useRef } from 'react'
import { Search, X, Table2, Globe2, Users, TrendingUp } from 'lucide-react'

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
    </section>
  )
}
