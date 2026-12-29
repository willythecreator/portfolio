'use client'
import type { CSSProperties } from 'react'
import BlackHole from './BlackHole'
import { FEATURED_PROJECTS, PUBLIC_PROJECTS } from '@/lib/data/projects'
import './home.css'

interface MainMenuProps {
  onNavigate: (view: string, data?: unknown) => void
}

// featured first, then other public ones, without duplicates
const SHOWN = [...new Set([...FEATURED_PROJECTS, ...PUBLIC_PROJECTS])].slice(0, 4)
const SECTIONS = ['about', 'terminal', 'games', 'contact', 'changelog']

export default function MainMenu({ onNavigate }: MainMenuProps) {
  return (
    <div className="hm">
      <header className="hm-hero">
        <BlackHole />
        <div className="hm-intro">
          <p>Willy / developer</p>
          <h1>ArcByte OS</h1>
          <p className="hm-type">systems . emulation . cosmos</p>
          <div className="hm-actions">
            <button className="hm-btn hm-primary" onClick={() => onNavigate('projects')}>All projects</button>
            <button className="hm-btn" onClick={() => onNavigate('contact')}>Contact me</button>
          </div>
        </div>
      </header>

      <h2>Selected work</h2>
      <div className="hm-grid">
        {SHOWN.map((p, i) => (
          <button
            key={p.slug}
            className="hm-card"
            style={{ '--i': i } as CSSProperties}
            onClick={() => onNavigate('project-detail', p.slug)}
          >
            <strong>{p.name}</strong>
            <span>{p.description}</span>
            <span>{p.tech.join(' · ')}</span>
          </button>
        ))}
      </div>

      <nav className="hm-nav">
        {SECTIONS.map((s) => (
          <button key={s} className="hm-btn" onClick={() => onNavigate(s)}>./{s}</button>
        ))}
      </nav>
    </div>
  )
}