'use client'
import type { CSSProperties, PointerEvent } from 'react'
import BlackHole from './BlackHole'
import { FEATURED_PROJECTS, PUBLIC_PROJECTS } from '@/lib/data/projects'
import './home.css'

const SHOWN = [...new Set([...FEATURED_PROJECTS, ...PUBLIC_PROJECTS])].slice(0, 5)
const TECH = [...new Set(SHOWN.flatMap((p) => p.tech))]
const SECTIONS = ['about', 'terminal', 'games', 'contact', 'changelog']

function spotlight(e: PointerEvent<HTMLElement>) {
  const box = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`)
  e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`)
}

export default function MainMenu({ onNavigate }: { onNavigate: (view: string, data?: unknown) => void }) {
  return (
    <div className="hx">
      <nav className="hx-nav">
        {SECTIONS.map((s) => <button key={s} onClick={() => onNavigate(s)}>./{s}</button>)}
      </nav>

      <header className="hx-hero">
        <BlackHole />
        <div className="hx-intro">
          <p>Willy · developer</p>
          <h1 data-text="ArcByte OS">ArcByte OS</h1>
          <p>Emulators, physics simulations and low-level code.</p>
          <div className="hx-actions">
            <button className="hx-primary" onClick={() => onNavigate('projects')}>Explore projects</button>
            <button onClick={() => onNavigate('contact')}>Contact me</button>
          </div>
        </div>
      </header>

      <div className="hx-marquee" aria-hidden="true">
        <div>{[...TECH, ...TECH].map((t, i) => <span key={i}>{t} ✦</span>)}</div>
      </div>

      <h2>Selected work</h2>
      {SHOWN.map((p, i) => (
        <button
          key={p.slug}
          className="hx-row"
          style={{ '--i': i } as CSSProperties}
          onPointerMove={spotlight}
          onClick={() => onNavigate('project-detail', p.slug)}
        >
          <em>0{i + 1}</em>
          <span><strong>{p.name}</strong><small>{p.description}</small><small>{p.tech.join(' · ')}</small></span>
          <b aria-hidden="true">→</b>
        </button>
      ))}
    </div>
  )
}