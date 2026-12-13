import React, { useRef } from 'react'
import { X, Table2 } from 'lucide-react'

export function Table({ title, headers, rows }) {
  const ref = useRef()
  return (
    <>
      <button
        className="quiet"
        aria-label={'View table for ' + title}
        onClick={() => ref.current.showModal()}
      >
        <Table2 size={16} /> Table
      </button>
      <dialog ref={ref} aria-label={title}>
        <div className="dialoghead">
          <h2>{title}</h2>
          <button onClick={() => ref.current.close()} aria-label="Close table">
            <X />
          </button>
        </div>
        <table aria-label={title}>
          <thead>
            <tr>
              {headers.map((h) => (
                <th scope="col" key={h}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) =>
                  j ? (
                    <td key={j}>{c}</td>
                  ) : (
                    <th scope="row" key={j}>
                      {c}
                    </th>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </dialog>
    </>
  )
}
