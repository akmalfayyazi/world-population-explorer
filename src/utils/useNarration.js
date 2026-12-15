import { useCallback, useEffect, useRef, useState } from 'react'
import { narratePanel } from './narration.js'

function focusedText(element) {
  const label = element.getAttribute('aria-label') || element.textContent.trim()
  const pressed = element.getAttribute('aria-pressed')
  const option = document.getElementById(element.getAttribute('aria-activedescendant'))
  const value = option?.textContent ?? element.getAttribute('aria-valuetext')
    ?? (element.matches('select') ? element.selectedOptions[0]?.text : undefined)
    ?? (element.matches('[role="combobox"]') ? element.value : undefined)
  const description = element.getAttribute('aria-describedby')?.split(/\s+/)
    .map((id) => document.getElementById(id)?.textContent.trim()).filter(Boolean).join(' ')
  return [label, value, pressed == null ? '' : pressed === 'true' ? 'Selected' : 'Not selected', description]
    .filter(Boolean).join('. ')
}

export function useNarration(s, db, compare) {
  const [enabled, setEnabled] = useState(false)
  const [error, setError] = useState('')
  const active = useRef(false)
  const last = useRef(null)
  const timer = useRef()
  const generation = useRef(0)
  const utterance = useRef(null)
  const current = useRef({ s, db, compare })
  current.current = { s, db, compare }
  const supported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window

  const stop = useCallback(() => {
    clearTimeout(timer.current)
    generation.current += 1
    utterance.current = null
    window.speechSynthesis?.cancel()
  }, [])

  const speak = useCallback((parts) => {
    stop()
    const id = generation.current
    const lines = parts.filter(Boolean)
    function next(index) {
      if (id !== generation.current || index >= lines.length) return
      const line = new SpeechSynthesisUtterance(lines[index])
      line.lang = 'en-US'
      line.onend = () => next(index + 1)
      line.onerror = () => {
        if (id !== generation.current) return
        active.current = false
        setEnabled(false)
        setError('Sound could not play. Check your browser and system speech settings.')
      }
      utterance.current = line
      window.speechSynthesis.speak(line)
    }
    next(0)
  }, [stop])

  const readFocus = useCallback((force = false) => {
    if (!active.current) return
    const element = document.activeElement
    const section = element.closest('[data-narration]')
    const panel = section?.dataset.narration
    const dialog = element.closest('dialog')
    const overview = !panel && (!dialog && (element === document.body || element.id === 'explore' || element.matches('[data-sound-toggle]')))
    const state = current.current
    const country = element.dataset.narrationCountry
    const control = !overview && element !== section ? focusedText(element) : ''
    const detail = country ? narratePanel('country', { ...state.s, names: [country] }, state.db) : []
    const about = dialog?.dataset.about != null
      ? [...dialog.querySelectorAll('h2, h3, p')].map((item) => item.textContent.trim().replace(/\s+/g, ' '))
      : []
    const summary = narratePanel(panel || (overview ? 'filters' : undefined), state.s, state.db)
    if (panel === 'filters') summary.push(state.compare ? 'Comparison is above the map.' : 'Comparison is below the map.')
    const key = JSON.stringify([control, detail, summary, about, dialog?.getAttribute('aria-label')])
    const previous = last.current
    if (!force && previous?.element === element && previous.key === key) return
    last.current = { element, key, panel, summary: JSON.stringify(summary), dialog }
    const parts = [overview ? 'World Population Explorer. Sound on. Use Tab or Shift Tab to move, Enter to activate, and J to turn sound off.' : control, ...detail]
    if (dialog && dialog !== previous?.dialog) parts.push(...(about.length ? about : [dialog.getAttribute('aria-label')]))
    if (force || element === section || previous?.panel !== panel || previous?.summary !== last.current.summary) parts.push(...summary)
    speak(parts)
  }, [speak])

  const schedule = useCallback(() => {
    if (!active.current) return
    clearTimeout(timer.current)
    timer.current = setTimeout(readFocus, 100)
  }, [readFocus])

  const toggle = useCallback(() => {
    if (!supported) return
    setError('')
    active.current = !active.current
    setEnabled(active.current)
    if (active.current) readFocus(true)
    else {
      stop()
      last.current = null
    }
  }, [readFocus, stop, supported])

  useEffect(() => {
    function keydown(event) {
      if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.altKey || event.metaKey) return
      if (!event.repeat && event.key.toLowerCase() === 'j'
        && !event.target.closest('textarea, select, [contenteditable]:not([contenteditable="false"]), input:not([type="range"])')) {
        event.preventDefault()
        toggle()
      } else if (event.key.startsWith('Arrow') || event.key === 'Enter' || event.key === 'Escape') schedule()
    }
    document.addEventListener('keydown', keydown)
    document.addEventListener('focusin', schedule)
    document.addEventListener('change', schedule)
    return () => {
      document.removeEventListener('keydown', keydown)
      document.removeEventListener('focusin', schedule)
      document.removeEventListener('change', schedule)
      if (active.current) stop()
    }
  }, [schedule, stop, toggle])

  useEffect(schedule, [s, db, compare, schedule])
  return { enabled, error, supported, toggle }
}
