import { useEffect, useRef, useState } from 'react'
import { describePanel } from '../utils/narration'

const controlSelector = 'button, a[href], input, select, textarea, [contenteditable], summary'
const editingSelector = 'input:not([type="range"]), select, textarea, [contenteditable]:not([contenteditable="false"])'
const overview = 'Sound on. Press J to turn it off. Tab moves between controls. ' +
  'Use the Read summary buttons for the population figures, rankings, and growth trends.'

function describeControl(target) {
  if (!target?.matches(controlSelector)) return ''
  const label = target.getAttribute('aria-label') || target.textContent.trim()
  const value = target.getAttribute('aria-valuetext') ||
    (target.tagName === 'SELECT' ? target.selectedOptions[0]?.text : target.value)
  const state = label.endsWith(', selected') ? null : target.getAttribute('aria-pressed')
  return [
    label,
    value && target.matches('select, input[type="range"], .year-entry input') ? value : '',
    state === 'true' ? 'Selected' : state === 'false' ? 'Not selected' : '',
  ].filter(Boolean).join('. ')
}

export default function useSoundMode(s, db) {
  const [enabled, setEnabled] = useState(false)
  const [error, setError] = useState('')
  const supported = typeof window.SpeechSynthesisUtterance === 'function' && !!window.speechSynthesis
  const active = useRef(false)
  const currentSpeech = useRef(null)
  const timer = useRef()
  const lastPanel = useRef(null)

  function stop() {
    clearTimeout(timer.current)
    currentSpeech.current = null
    window.speechSynthesis.cancel()
  }

  function speak(parts) {
    stop()
    function play(index) {
      if (index === parts.length) {
        currentSpeech.current = null
        return
      }
      const utterance = new window.SpeechSynthesisUtterance(parts[index])
      utterance.lang = document.documentElement.lang || 'en'
      currentSpeech.current = utterance
      utterance.onend = () => {
        if (active.current && currentSpeech.current === utterance) play(index + 1)
      }
      utterance.onerror = ({ error: reason }) => {
        if (currentSpeech.current !== utterance || ['canceled', 'interrupted'].includes(reason)) return
        active.current = false
        setEnabled(false)
        setError('Audio playback is unavailable.')
      }
      window.speechSynthesis.speak(utterance)
    }
    play(0)
  }

  function narrate(target, includePanel = false, intro = []) {
    const panel = target?.closest('[data-narration]')?.dataset.narration
    const dialog = target?.closest('dialog[open]')
    const about = dialog?.id === 'about-data'
    const summary = about
      ? [...dialog.querySelectorAll('h2, h3, p')].map((item) => item.textContent.trim().replace(/\s+/g, ' '))
      : describePanel(panel, s, db)
    const control = describeControl(target?.closest(controlSelector))
    const parts = [...intro, ...(control ? [control] : [])]
    if (includePanel || (about ? 'about' : panel) !== lastPanel.current) parts.push(...summary)
    lastPanel.current = about ? 'about' : panel
    speak(parts)
  }

  function toggle() {
    if (!supported) return
    active.current = !active.current
    setEnabled(active.current)
    setError('')
    if (active.current) narrate(document.activeElement, true, [overview])
    else {
      lastPanel.current = null
      stop()
      if (document.activeElement?.matches('[data-read-summary]')) {
        document.querySelector('[data-sound-toggle]')?.focus()
      }
    }
  }

  useEffect(() => {
    if (!supported) return
    function onKey(event) {
      if (event.defaultPrevented || event.repeat || event.isComposing || event.ctrlKey || event.altKey ||
          event.metaKey || event.key.toLowerCase() !== 'j' || event.target.closest?.(editingSelector)) return
      event.preventDefault()
      toggle()
    }
    function onFocus(event) {
      if (!active.current) return
      clearTimeout(timer.current)
      timer.current = setTimeout(() => narrate(event.target), 100)
    }
    function onClick(event) {
      if (!active.current || event.target.closest?.('[data-sound-toggle]') ||
          !event.target.closest?.(controlSelector + ', [data-country]')) return
      clearTimeout(timer.current)
      const target = event.target.closest(controlSelector) ?? event.target
      timer.current = setTimeout(() => {
        const focused = document.activeElement
        if (focused.closest('dialog[open]') || target.closest('dialog') || !target.isConnected) {
          narrate(focused, true)
        } else {
          narrate(target, !!target.closest('[data-read-summary]'))
        }
      }, 100)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('focusin', onFocus)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('focusin', onFocus)
      document.removeEventListener('click', onClick)
    }
  })

  useEffect(() => {
    const focused = document.activeElement
    if (!active.current || !focused.closest('[data-narration]')) return
    clearTimeout(timer.current)
    timer.current = setTimeout(() => narrate(focused, true), 180)
  }, [s])

  useEffect(() => () => {
    if (supported && active.current) stop()
  }, [supported])

  return { enabled, error, supported, toggle }
}
