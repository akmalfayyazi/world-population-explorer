import React from 'react'
import { createRoot } from 'react-dom/client'
import { parse } from './utils/data'
import App from './App'
import './styles.css'
const root = createRoot(document.getElementById('root'))
root.render(<p role="status">Loading population estimates…</p>)
async function load(file) {
  // The optional single-file build embeds the exact same data for offline Safari use.
  const asset = document.getElementById(file)
  const r = await fetch(
    asset
      ? 'data:application/octet-stream;base64,' + asset.textContent
      : import.meta.env.BASE_URL + 'data/' + file,
  )
  if (!r.ok) throw Error('Cannot load ' + file)
  return file.endsWith('csv') ? r.text() : r.json()
}
Promise.all([load('population.csv'), load('countries.geojson')])
  .then((args) => root.render(<App db={parse(...args)} />))
  .catch((e) =>
    root.render(
      <main role="alert">
        Data unavailable. {e.message}{' '}
        <button onClick={() => location.reload()}>Retry</button>
      </main>,
    ),
  )
