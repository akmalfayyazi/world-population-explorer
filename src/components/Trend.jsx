import React, { useEffect, useRef, useState } from 'react'
import { Table } from './UI'
import { yearLabel as yr, fmt } from '../utils/data'
const colors = ['#ac4313', '#066c75', '#58479c', '#25629b', '#794458']
const dash = ['solid', 'dash', 'dot', 'dashdot', 'longdash']
export default function Trend({ s, db, send, headingRef }) {
  const ref = useRef(),
    [error, fail] = useState(false),
    [point, setPoint] = useState(null)
  const names = s.world ? ['World'] : s.names
  const years = db.years.filter((y) => y >= s.start && y <= s.end)
  const title = (s.world ? 'World' : 'Country') + ' population trends'
  useEffect(() => {
    const el = ref.current,
      plot = window.Plotly
    if (!el || !names.length) return
    if (!plot) {
      fail(true)
      return
    }
    const traces = names.map((name, i) => ({
      name,
      type: 'scatter',
      mode: 'lines+markers',
      connectgaps: false,
      x: years,
      y: years.map((y) => db.value(name, y)),
      text: years.map(yr),
      hovertemplate: '%{text} · %{y:,.0f} people<extra>' + name + '</extra>',
      marker: {
        size: 5,
        symbol: ['circle', 'square', 'diamond', 'triangle-up', 'cross'][i],
      },
      line: {
        width: 2.5,
        dash: dash[i],
        color: s.world ? '#066c75' : colors[i],
      },
    }))
    function tickSpec(lo, hi) {
      const count = el.clientWidth < 480 ? 3 : 6
      const visible = years.filter((y) => y >= lo && y <= hi)
      if (!visible.length) return { tickvals: [], ticktext: [] }
      const ticks = Array.from(
        new Set(
          Array.from({ length: count }, (_, i) =>
            visible.reduce((best, y) => {
              const target = lo + (i * (hi - lo)) / (count - 1)
              return Math.abs(y - target) < Math.abs(best - target) ? y : best
            }),
          ),
        ),
      )
      return { tickvals: ticks, ticktext: ticks.map(yr) }
    }
    function draw() {
      const axis = {
        gridcolor: '#e4ebee',
        zeroline: false,
        automargin: true,
        fixedrange: false,
      }
      plot
        .react(
          el,
          traces,
          {
            height: 310,
            autosize: true,
            margin: { l: 68, r: 24, t: 10, b: 54 },
            font: { family: 'Arial', color: '#3b5263' },
            hovermode: 'closest',
            dragmode: 'zoom',
            showlegend: false,
            xaxis: {
              ...axis,
              type: 'linear',
              title: { text: 'Year' },
              range: [s.start, s.end],
              ...tickSpec(s.start, s.end),
            },
            yaxis: {
              ...axis,
              title: { text: s.log ? 'People (log)' : 'People' },
              rangemode: s.log ? 'normal' : 'tozero',
              type: s.log ? 'log' : 'linear',
              exponentformat: 'B',
            },
            shapes: [
              {
                type: 'line',
                xref: 'x',
                yref: 'paper',
                x0: s.year,
                x1: s.year,
                y0: 0,
                y1: 1,
                line: { width: 1.5, dash: 'dot', color: '#607080' },
              },
            ],
          },
          { displayModeBar: false, displaylogo: false, doubleClick: 'reset' },
        )
        .catch(() => fail(true))
    }
    draw()
    el.on('plotly_click', ({ points }) => {
      const clicked = points[0]
      if (clicked) setPoint({ name: clicked.data.name, year: clicked.x })
    })
    el.on('plotly_relayout', (event) => {
      if (!('xaxis.range[0]' in event || event['xaxis.autorange'])) return
      const [a, b] = el._fullLayout.xaxis.range
      const spec = tickSpec(a, b)
      plot.relayout(el, {
        'xaxis.tickvals': spec.tickvals,
        'xaxis.ticktext': spec.ticktext,
      })
    })
    let w = el.clientWidth
    const observer = new ResizeObserver(() => {
      if (el.clientWidth !== w) {
        w = el.clientWidth
        draw()
        plot.Plots.resize(el)
      }
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      plot.purge(el)
    }
  }, [s, db])
  return (
    <article className="panel trend">
      <div className="head">
        <h2 ref={headingRef} tabIndex={-1}>Population trends</h2>
        <Table
          title={title}
          headers={['Year', ...names]}
          rows={years.map((y) => [
            yr(y),
            ...names.map((n) => fmt(db.value(n, y))),
          ])}
        />
      </div>
      <div className="head controls">
        <div className="switch">
          {['Countries', 'World'].map((label, i) => (
            <button
              key={label}
              aria-pressed={s.world === !!i}
              onClick={() => send({ world: !!i })}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="row">
          <select
            aria-label="Population scale"
            value={s.log ? 'log' : 'linear'}
            onChange={(e) => send({ log: e.target.value === 'log' })}
          >
            <option value="linear">Linear</option>
            <option value="log">Logarithmic</option>
          </select>
          <button onClick={() => send({})}>Reset zoom</button>
        </div>
      </div>
      {s.log && (
        <p>
          Equal vertical steps mean equal ratios. A rise from 1M to 10M takes
          the same space as 10M to 100M. Only positive values appear.
        </p>
      )}
      <div className="series">
        {names.map((n, i) => (
          <span key={n}>
            <b style={{ color: s.world ? '#066c75' : colors[i] }}>
              {'●■◆▲✚'[i]}
            </b>{' '}
            {n}
            {years.every((y) => db.value(n, y) == null) ? ' (N/A)' : ''}
          </span>
        ))}
      </div>
      {!names.length && <p>Search for a country to compare, or select World.</p>}
      {names.length > 0 && (
        <div className="trend-comparison">
          <table>
            <caption>Population change from {yr(s.start)} to {yr(s.end)}</caption>
            <thead>
              <tr>
                <th scope="col">Place</th>
                <th scope="col">{yr(s.start)}</th>
                <th scope="col">{yr(s.end)}</th>
                <th scope="col">Change</th>
              </tr>
            </thead>
            <tbody>
              {names.map((name) => {
                const start = db.value(name, s.start)
                const end = db.value(name, s.end)
                const delta = start == null || end == null ? null : end - start
                return (
                  <tr key={name}>
                    <th scope="row">{name}</th>
                    <td>{fmt(start)}</td>
                    <td>{fmt(end)}</td>
                    <td>{delta > 0 ? '+' : ''}{fmt(delta)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
      {error && (
        <p role="alert">Chart unavailable. Open the table for observations.</p>
      )}
      {names.length > 0 && <div
        ref={ref}
        className="trend-plot"
        role="img"
        aria-label={
          title +
          ' from ' +
          yr(s.start) +
          ' to ' +
          yr(s.end) +
          '. Exact observations in table.'
        }
      />}
      <p role="status">
        {point && names.includes(point.name) && years.includes(point.year) &&
          `${point.name} · ${yr(point.year)} · ${fmt(db.value(point.name, point.year))} people`}
      </p>
      <small>
        Click a point or open the table for exact counts. Drag to zoom or use the trend range above. Vertical guide · {yr(s.year)}
        . Gaps indicate missing observations.
      </small>
    </article>
  )
}
