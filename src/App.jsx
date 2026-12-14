import React, { useReducer, useRef } from 'react'
import { Globe2, Info, RotateCcw, X } from 'lucide-react'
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
  const modal = useRef(),
    [key, reset] = useReducer((k) => k + 1, 0)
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
          <div className="row actions">
            <button onClick={() => modal.current.showModal()}>
              <Info />
              About the data
            </button>
            <button className="primary" onClick={reset}>
              <RotateCcw />
              Reset filters
            </button>
          </div>
        </div>
      </header>
      <dialog ref={modal} aria-label="About the data">
        <div className="dialoghead">
          <h2>About the data</h2>
          <button aria-label="Close" onClick={() => modal.current.close()}>
            <X />
          </button>
        </div>
        <p>
          {source} compiled these estimates from HYDE, Gapminder and UN World
          Population Prospects. Earlier estimates are particularly uncertain.
          Modern boundaries provide geographic context for every year.
        </p>
        <h3>Reading time</h3>
        <p>
          Negative years are shown as BCE. The file includes a year labeled 0
          between 1000 BCE and 100. We keep that numeric reference point as
          supplied. Traditional BCE/CE calendars have no year zero. The slider
          steps through recorded years. The trend uses elapsed time.
        </p>
        <h3>Comparing places</h3>
        <p>
          The first chip is in focus. Choose up to five countries or
          territories. A sixth replaces the last. Growth is the percentage
          change in the focused population from the trend start to the selected
          year. Small lines summarize that period.
        </p>
        <p>
          The map shows people, not density. Gray means no matching observation.
          Small territories may lack outlines. Tables include exact counts and
          mark missing values N/A. World and six continents use separate
          published totals. No populations are added together.
        </p>
      </dialog>
      <Dashboard key={key} db={db} />
    </>
  )
}
