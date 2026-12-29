'use client'
import type { CSSProperties, KeyboardEvent } from 'react'
import Sprite, { pixelFont } from '../pixel/Sprite'
import { FEATURED_PROJECTS, PUBLIC_PROJECTS } from '@/lib/data/projects'
import '../arcade.css'

const COLORS = ['#ff2a6d', '#05d9e8', '#ffe600', '#39ff14', '#b967ff']
const SHOWN = [...new Set([...FEATURED_PROJECTS, ...PUBLIC_PROJECTS])].slice(0, 4)
const MODES = ['projects', 'games', 'terminal', 'about', 'contact']

function arrows(e: KeyboardEvent<HTMLElement>) {
  if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
  e.preventDefault()
  const items = [...e.currentTarget.querySelectorAll('button')]
  const now = items.indexOf(document.activeElement as HTMLButtonElement)
  const next = now + (e.key === 'ArrowDown' ? 1 : -1)
  items[(next + items.length) % items.length].focus()
}

export default function MainMenu({ onNavigate }: { onNavigate: (view: string, data?: unknown) => void }) {
  return (
    <div className={`ar ${pixelFont.className}`}>
      <div className="ar-hud"><span>1UP WILLY</span><span>CREDIT 01</span></div>
      <h1>ARCBYTE</h1>
      <p style={{ fontSize: 10 }}>EMULATORS · PHYSICS · LOW LEVEL</p>
      <div className="ar-army">
        {COLORS.map((c) => <Sprite key={c} color={c} />)}
      </div>

      <h2>SELECT MODE</h2>
      <nav className="ar-menu" onKeyDown={arrows}>
        {MODES.map((m, i) => (
          <button key={m} autoFocus={i === 0} onClick={() => onNavigate(m)}>{m.toUpperCase()}</button>
        ))}
      </nav>

      <h2>SELECT CARTRIDGE</h2>
      <div className="ar-grid">
        {SHOWN.map((p, i) => (
          <button key={p.slug} className="ar-cart" style={{ '--c': COLORS[i] } as CSSProperties}
            onClick={() => onNavigate('project-detail', p.slug)}>
            {p.name}
            <p>{p.description}</p>
          </button>
        ))}
      </div>
    </div>
  )
}