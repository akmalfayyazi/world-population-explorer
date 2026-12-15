import React from 'react'
import { Volume2 } from 'lucide-react'

export default function ReadSummary({ title }) {
  return (
    <button className="quiet" type="button" data-read-summary aria-label={'Read summary for ' + title}>
      <Volume2 size={16} aria-hidden="true" /> Read summary
    </button>
  )
}
