import React, { useReducer } from 'react'
import { Globe2 } from 'lucide-react'
import { initial, change } from './utils/data'
import { Filters, KPIs } from './components/UI'
import { PopulationMap, Bars } from './components/Geography'
import Trend from './components/Trend'
const source = (
  <a href="https://ourworldindata.org/grapher/population?tab=map">
    Our World in Data
  </a>
)
function Dashboard({ db }) {
  const [s, send] = useReducer(change, initial)
  const props = {
    s,
    db,
    send,
    select: (name) => send({ type: 'select', name }),
  }
  return (
    <main id="explore" tabIndex={-1}>
      <Filters {...props} />
      <KPIs {...props} />
      <div className="grid">
        <PopulationMap {...props} />
        <Bars {...props} />
        <Trend {...props} />
        <Bars regional {...props} />
      </div>
      <footer>
        <span>
          Population estimates · {source} (2024) · HYDE, Gapminder and UN World
          Population Prospects
        </span>
        <span>Track D · Group 6 – MUNGKENNN</span>
      </footer>
    </main>
  )
}
export default function App({ db }) {
  return (
    <>
      <a className="skip" href="#explore">
        Skip to filters
      </a>
      <header>
        <div className="mast">
          <span className="brand">
            <Globe2 size={32} />
          </span>
          <div>
            <h1>World Population Explorer</h1>
            <p>
              Explore population estimates across countries and centuries. Data
              from {source}.
            </p>
          </div>
        </div>
      </header>
      <Dashboard db={db} />
    </>
  )
}
