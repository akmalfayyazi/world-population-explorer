import React, { useMemo } from 'react'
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
export function PopulationMap({ db }) {
  const paths = useMemo(
    () => db.features.map((f) => ({ ...f, d: path(f.geometry) })),
    [db],
  )
  return (
    <article className="panel map">
      <h2>World map</h2>
      <svg role="img" aria-label="World country boundaries" viewBox="0 0 1000 470" width="100%">
        {paths.map(({ d }, i) => (
          <path key={i} d={d} fillRule="evenodd" fill="#d5dbe2" stroke="#456273" />
        ))}
      </svg>
    </article>
  )
}
