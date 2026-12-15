import React, { useLayoutEffect, useReducer, useRef, useState } from 'react'
import { Globe2, Info, Keyboard, RotateCcw, Volume2, VolumeX, X } from 'lucide-react'
import { initial, change } from './utils/data'
import { useNarration } from './utils/useNarration'
import { Filters, KPIs } from './components/UI'
import { PopulationMap, Bars } from './components/Geography'
import Trend from './components/Trend'
const source = (
  <a href="https://ourworldindata.org/grapher/population?tab=map">
    Our World in Data
  </a>
)
function Dashboard({ db, s, send, compare, setCompare }) {
  const trendHeading = useRef()
  const previousTrend = useRef(null)
  function changeCompare(next) {
    if (next === compare) return
    previousTrend.current = trendHeading.current.closest('article').getBoundingClientRect()
    setCompare(next)
  }
  useLayoutEffect(() => {
    const previous = previousTrend.current
    previousTrend.current = null
    if (!previous || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const panel = trendHeading.current.closest('article')
    panel.getAnimations().forEach((animation) => animation.cancel())
    const current = panel.getBoundingClientRect()
    panel.animate([
      { transform: `translate(${previous.left - current.left}px, ${previous.top - current.top}px)` },
      { transform: 'none' },
    ], { duration: 240, easing: 'ease-out' })
  }, [compare])
  const props = {
    s,
    db,
    send,
    select: (name) => send({ type: 'select', name }),
  }
  return (
    <main id="explore" tabIndex={-1}>
      <Filters
        {...props}
        compare={compare}
        toggleCompare={() => changeCompare(!compare)}
        showComparison={() => changeCompare(true)}
      />
      <KPIs {...props} />
      <div className={'grid' + (compare ? ' compare-grid' : '')}>
        {(compare ? ['trend', 'map', 'ranking', 'regions'] : ['map', 'ranking', 'trend', 'regions']).map((panel) => {
          if (panel === 'trend') return <Trend key={panel} {...props} headingRef={trendHeading} />
          if (panel === 'map') return <PopulationMap key={panel} {...props} />
          return <Bars key={panel} {...props} regional={panel === 'regions'} />
        })}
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
  const [s, send] = useReducer(change, initial)
  const [compare, setCompare] = useState(false)
  const sound = useNarration(s, db, compare)
  function resetFilters() {
    send(initial)
    setCompare(false)
    reset()
  }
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
            <button data-sound-toggle aria-label="Sound narration" aria-keyshortcuts="J"
              aria-pressed={sound.enabled} disabled={!sound.supported} onClick={sound.toggle}>
              {sound.enabled ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
              Sound {sound.enabled ? 'on' : 'off'}
            </button>
            <button className="primary" onClick={resetFilters}>
              <RotateCcw />
              Reset filters
            </button>
          </div>
        </div>
        <p className="keyboard-guide">
          <Keyboard size={18} aria-hidden="true" />
          <span><strong>Keyboard navigation</strong> · Tab: next control · Shift+Tab: previous control · Enter: activate
            {sound.supported ? ' · J: toggle sound' : ' · Sound unavailable in this browser'}
          </span>
        </p>
        {sound.error && <p role="status">{sound.error}</p>}
      </header>
      <dialog ref={modal} aria-label="About the data" data-about="">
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
      <Dashboard key={key} db={db} s={s} send={send} compare={compare} setCompare={setCompare} />
    </>
  )
}
