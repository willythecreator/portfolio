'use client'
import { useState, type KeyboardEvent } from 'react'
import Typed, { termFont } from '../Typed'
import { FEATURED_PROJECTS, PUBLIC_PROJECTS } from '@/lib/data/projects'
import '../terminal.css'

const FILES = [...new Set([...FEATURED_PROJECTS, ...PUBLIC_PROJECTS])].slice(0, 4).map((p) => ({
  label: `${p.slug}.dat`,
  info: `${p.name}\n${p.description}\nLANG: ${p.tech.join(', ')}`,
  view: 'project-detail',
  slug: p.slug as string | undefined,
}))

const COMMANDS = [
  ['projects', 'Full project archive.'],
  ['about', 'Personnel file: Willy.'],
  ['terminal', 'Direct shell access.'],
  ['games', 'Recreational software. Use on company time is prohibited.'],
  ['contact', 'Open a communication channel.'],
].map(([view, info]) => ({ label: view, info, view, slug: undefined as string | undefined }))

const ITEMS = [...FILES, ...COMMANDS]

export default function MainMenu({ onNavigate }: { onNavigate: (view: string, data?: unknown) => void }) {
  const [on, setOn] = useState(0)

  const arrows = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
    e.preventDefault()
    const next = (on + (e.key === 'ArrowDown' ? 1 : -1) + ITEMS.length) % ITEMS.length
    e.currentTarget.querySelectorAll('button')[next].focus()
  }

  return (
    <div className={`tm ${termFont.className}`}>
      <div className="tm-roll" />
      <div>ArcByte Industries Unified Operating System</div>
      <div>Personal terminal of Willy, developer</div>
      <div className="tm-rule" />

      <nav onKeyDown={arrows}>
        {ITEMS.map((item, i) => (
          <div key={item.label}>
            {i === 0 && <div>Recovered files:</div>}
            {i === FILES.length && <div style={{ marginTop: 14 }}>Commands:</div>}
            <button
              className="tm-item"
              data-on={on === i}
              autoFocus={i === 0}
              onFocus={() => setOn(i)}
              onMouseEnter={() => setOn(i)}
              onClick={() => onNavigate(item.view, item.slug)}
            >
              &gt; [ {item.label} ]
            </button>
          </div>
        ))}
      </nav>

      <div className="tm-rule" />
      <div className="tm-out" aria-live="polite">
        <Typed key={on} text={ITEMS[on].info} />
      </div>
    </div>
  )
}