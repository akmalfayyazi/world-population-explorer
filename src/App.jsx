import React from 'react'
import { Globe2 } from 'lucide-react'
const source = (
  <a href="https://ourworldindata.org/grapher/population?tab=map">
    Our World in Data
  </a>
)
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
    <main id="explore" tabIndex={-1}>
      <p>{db.countries.length} countries and territories</p>
      <footer>
        <span>
          Population estimates · {source} (2024) · HYDE, Gapminder and UN World
          Population Prospects
        </span>
        <span>Track D · Group 6 – MUNGKENNN</span>
      </footer>
    </main>
    </>
  )
}
