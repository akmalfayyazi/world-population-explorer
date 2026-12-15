import React, { useMemo, useState, useRef } from 'react'
import { Plus, Minus, LocateFixed, Check } from 'lucide-react'
import { Table } from './UI'
import ReadSummary from './ReadSummary'
import { yearLabel as yr, fmt, short, ranked, regions } from '../utils/data'

// Equal Earth projection. The supplied Natural Earth polygons split at the dateline.
function project([lon, lat]) {
  const rad = Math.PI / 180,
    m = Math.sqrt(3) / 2,
    t = Math.asin(m * Math.sin(lat * rad)),
    q = t * t,
    h = q * q * q
  const a = 1.340264,
    b = -0.081106,
    c = 0.000893,
    d = 0.003796
  return [
    500 +
      (181 * lon * rad * Math.cos(t)) /
        (m * (a + 3 * b * q + h * (7 * c + 9 * d * q))),
    241 - 181 * t * (a + b * q + h * (c + d * q)),
  ]
    .map((v) => v.toFixed(2))
    .join(',')
}
function path({ coordinates, type }) {
  const rings = type === 'Polygon' ? coordinates : coordinates.flat()
  return rings.map((r) => 'M' + r.map(project).join('L') + 'Z').join('')
}
const bins = [0, 1e6, 1e7, 5e7, 1e8, 5e8, 1e9]
const palette = [
  '#e0f4ef',
  '#b4e6db',
  '#7aced0',
  '#40adb4',
  '#14838e',
  '#085867',
  '#053347',
]
const fill = (v) =>
  v == null ? '#d5dbe2' : palette[bins.findLastIndex((b) => v >= b)]
export function PopulationMap({ s, db, select, soundEnabled }) {
  const [tip, setTip] = useState(null),
    [zoom, setZoom] = useState(1),
    [center, move] = useState([500, 235])
  const drag = useRef(null),
    svg = useRef(),
    v = (n) => db.value(n, s.year)
  const paths = useMemo(
    () => db.features.map((f) => ({ ...f, d: path(f.geometry) })),
    [db],
  )
  function pan(e) {
    if (!drag.current || drag.current.x === null || zoom === 1) return
    const { x, y, c } = drag.current,
      k = 1000 / svg.current.clientWidth / zoom
    if (Math.hypot(x - e.clientX, y - e.clientY) > 3) drag.current.moved = true
    move(
      c.map((p, i) =>
        Math.min(
          i ? 470 : 1000,
          Math.max(0, p + k * (i ? y - e.clientY : x - e.clientX)),
        ),
      ),
    )
  }
  React.useEffect(() => {
    const dismiss = (e) => {
      if (e.key === 'Escape') setTip(null)
    }
    document.addEventListener('keydown', dismiss)
    return () => document.removeEventListener('keydown', dismiss)
  }, [])
  const title = 'Population by country · ' + yr(s.year)
  return (
    <article className="panel map" data-narration="map">
      <div className="head">
        <h2>
          Population by country <em>{yr(s.year)}</em>
        </h2>
        <div className="row">
          {soundEnabled && <ReadSummary title="population map" />}
          <Table
            title={title}
            headers={['Country or territory', 'People', 'Boundary']}
            rows={db.countries.map((n) => [
              n,
              fmt(v(n)),
              db.mapped.has(n) ? 'Matched' : 'Unavailable',
            ])}
          />
        </div>
      </div>
      <p>
        Choose a country to focus on it. Darker shades indicate more people.
      </p>
      <div className="canvas">
        <div className="zooms">
          <button
            aria-label="Zoom in"
            disabled={zoom >= 8}
            onClick={() => setZoom(zoom * 2)}
          >
            <Plus />
          </button>
          <button
            aria-label="Zoom out"
            disabled={zoom === 1}
            onClick={() => {
              if (zoom === 2) move([500, 235])
              setZoom(zoom / 2)
            }}
          >
            <Minus />
          </button>
          <button
            aria-label="Reset map"
            onClick={() => {
              setZoom(1)
              move([500, 235])
            }}
          >
            <LocateFixed />
          </button>
          {zoom > 1 &&
            [
              ['left', '←', -1, 0],
              ['right', '→', 1, 0],
              ['up', '↑', 0, -1],
              ['down', '↓', 0, 1],
            ].map(([label, arrow, dx, dy]) => (
              <button
                key={label}
                aria-label={'Pan ' + label}
                onClick={() =>
                  move(([x, y]) => [
                    Math.max(0, Math.min(1000, x + (dx * 180) / zoom)),
                    Math.max(0, Math.min(470, y + (dy * 100) / zoom)),
                  ])
                }
              >
                {arrow}
              </button>
            ))}
        </div>
        <svg
          ref={svg}
          role="img"
          aria-label={
            title +
            '. Use the table for values and the country search for selection.'
          }
          style={{ touchAction: zoom > 1 ? 'none' : 'pan-y' }}
          viewBox={[
            center[0] - 500 / zoom,
            center[1] - 235 / zoom,
            1000 / zoom,
            470 / zoom,
          ].join(' ')}
          onPointerDown={(e) => {
            drag.current = { x: e.clientX, y: e.clientY, c: center }
          }}
          onPointerMove={pan}
          onPointerCancel={() => {
            drag.current = null
            setTip(null)
          }}
          onPointerLeave={() => {
            drag.current = null
            setTip(null)
          }}
          onPointerUp={() => {
            if (drag.current) drag.current.x = null
          }}
        >
          <g
            onPointerMove={(e) => {
              if (drag.current?.x === null) drag.current = null
            }}
          >
            {paths.map(({ name, properties, d }, i) => (
              <path
                key={i}
                d={d}
                fillRule="evenodd"
                fill={fill(v(name))}
                stroke={v(name) == null || v(name) < 5e7 ? '#456273' : 'white'}
                strokeWidth={0.95 / zoom}
                data-country={name}
                className={name ? 'land' : ''}
                onClick={() => {
                  setTip(null)
                  if (name && !drag.current?.moved) select(name)
                }}
                onPointerMove={(e) =>
                  setTip({
                    name: name || properties.name,
                    value: v(name),
                    x: e.clientX,
                    y: e.clientY,
                  })
                }
                onPointerLeave={() => setTip(null)}
              />
            ))}
            {paths
              .filter((f) => s.names.includes(f.name))
              .map((f) => (
                <path
                  key={f.code}
                  d={f.d}
                  fill="none"
                  pointerEvents="none"
                  stroke={f.name === s.names[0] ? '#b74612' : '#172846'}
                  strokeWidth={2.5 / zoom}
                  strokeDasharray={f.name === s.names[0] ? undefined : '4 2'}
                />
              ))}
          </g>
        </svg>
        {tip && (
          <div
            className="tip"
            style={{
              left: Math.max(4, Math.min(innerWidth - 220, tip.x + 12)),
              top: Math.min(innerHeight - 100, tip.y + 12),
            }}
          >
            {tip.name} · {yr(s.year)}
            <br />
            {fmt(tip.value)} {tip.value != null ? 'people' : ''}
          </div>
        )}
      </div>
      <div className="legend">
        {[
          '<1M',
          '1–<10M',
          '10–<50M',
          '50–<100M',
          '100–<500M',
          '500M–<1B',
          '1B+',
          'No data',
        ].map((label, i) => (
          <span key={label}>
            <i style={{ background: palette[i] || fill(null) }} />
            {label}
          </span>
        ))}
      </div>
      <small>
        <b>Solid outline</b> · {s.names[0] ?? 'No country selected'}
        {s.names[0] && !db.mapped.has(s.names[0]) ? ' (no boundary)' : ''}
        {s.names.length > 1 ? '　 Dashed · comparisons' : ''}　 Unmapped places
        appear in the table.
      </small>
    </article>
  )
}
export function Bars({ s, db, select, send, soundEnabled, regional = false }) {
  const v = (n) => db.value(n, s.year)
  const sorted = ranked(regional ? regions : db.countries, s.year, db.value)
  const names = regional
    ? [...sorted, ...regions.filter((n) => v(n) == null)]
    : sorted.slice(0, s.top)
  const max = v(names[0]),
    title = regional ? 'Population by continent' : 'Country ranking'
  return (
    <article className={'panel bars ' + (regional ? 'regional' : '')} data-narration={regional ? 'regions' : 'ranking'}>
      <div className="head">
        <h2>{title}</h2>
        <div className="row">
          {soundEnabled && <ReadSummary title={title} />}
          {!regional && (
            <select
              aria-label="Ranking size"
              value={s.top}
              onChange={(e) => send({ top: +e.target.value })}
            >
              {[5, 10, 20].map((t) => (
                <option key={t} value={t}>
                  Top {t}
                </option>
              ))}
            </select>
          )}
          <Table
            title={title + ' · ' + yr(s.year)}
            headers={[
              regional ? 'Continent' : 'Country or territory',
              'People',
            ]}
            rows={names.map((n) => [n, fmt(v(n))])}
          />
        </div>
      </div>
      <p>
        {regional
          ? 'OWID continent estimates'
          : 'Most populous countries and territories'}{' '}
        · {yr(s.year)}
      </p>
      <div className="barlist">
        {!names.length && <p>No country observations available.</p>}
        {names.map((n, i) => {
          const active = !regional && s.names.includes(n),
            focus = active && s.names[0] === n
          const Tag = regional ? 'div' : 'button'
          return (
            <Tag
              className={
                'bar ' + (focus ? 'focused' : active ? 'compared' : '')
              }
              key={n}
              title={n + ' · ' + fmt(v(n))}
              {...(!regional
                ? {
                    onClick: () => select(n),
                    'aria-pressed': focus,
                    'aria-label':
                      n +
                      ', ' +
                      fmt(v(n)) +
                      ' people' +
                      (active ? ', selected' : ''),
                  }
                : {})}
            >
              <span>
                {!regional && <small>{i + 1}</small>}
                {n}
                {active && <Check size={14} />}
              </span>
              <span className="track">
                {v(n) != null && (
                  <i style={{ width: (v(n) / max) * 100 + '%' }} />
                )}
              </span>
              <strong>{short(v(n))}</strong>
            </Tag>
          )
        })}
      </div>
      <small>People from zero · K = thousand, M = million, B = billion</small>
    </article>
  )
}
