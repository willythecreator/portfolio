'use client'

import { useEffect, useCallback } from 'react'
import { useNav } from '@/lib/NavigationProvider'
import { useSpin } from '@/lib/FrameTicker'
import { arcbyteArt } from '@/lib/ascii-art/text-arcbyte'
import { PROJECTS, PUBLIC_PROJECTS, FEATURED_PROJECTS } from '@/lib/data/projects'
import { ABOUT } from '@/lib/data/about'

interface MenuItemData {
  icon: string
  title: string
  description: string
}

interface MainMenuProps {
  onNavigate: (view: string, data?: unknown) => void
}

const featured = FEATURED_PROJECTS[0]?.name ?? 'Advance-Pocket'

const ITEMS: MenuItemData[] = [
  { icon: '>_', title: 'TERMINAL', description: 'Interactive shell for commands, easter eggs, and the virtual filesystem.' },
  { icon: '//', title: 'PROJECTS', description: `${PUBLIC_PROJECTS.length} public / ${PROJECTS.length} total projects. Featured: ${featured}.` },
  { icon: '>>', title: 'GAMES', description: 'Playable CRT minigames: Space Invaders, Tetris, Pac-Man, and DOOM.' },
  { icon: '[]', title: 'ABOUT', description: `Who is behind ArcByte OS. Now building: ${ABOUT.currentlyBuilding.title}.` },
  { icon: '<>', title: 'CONTACT', description: 'GitHub, email, and resume (on request) — easy ways to reach me.' },
  { icon: '::', title: 'SYSTEM', description: 'System info, neofetch, and the ArcByte OS changelog.' },
]

const COLS = 3

const VIEW_MAP: Record<string, string> = {
  TERMINAL: 'terminal',
  PROJECTS: 'projects',
  GAMES: 'games',
  ABOUT: 'about',
  CONTACT: 'contact',
  SYSTEM: 'neofetch',
}

export default function MainMenu({ onNavigate }: MainMenuProps) {
  const nav = useNav()
  const total = ITEMS.length
  const spinChar = useSpin(10)

  const handleKey = useCallback((e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft' || e.key === 'a') { e.preventDefault(); nav.move(-1, 0, COLS, total) }
    else if (e.key === 'ArrowRight' || e.key === 'd') { e.preventDefault(); nav.move(1, 0, COLS, total) }
    else if (e.key === 'ArrowUp' || e.key === 'w') { e.preventDefault(); nav.move(0, -1, COLS, total) }
    else if (e.key === 'ArrowDown' || e.key === 's') { e.preventDefault(); nav.move(0, 1, COLS, total) }
    else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      const item = ITEMS[nav.focused]
      if (item) onNavigate(VIEW_MAP[item.title])
    }
  }, [nav, total, onNavigate])

  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  return (
    <div className="menu">
      <section className="menu-hero" aria-label="Welcome">
        <div className="menu-hero-left">
          <div className="menu-kicker">WILLYTHECREATOR / INTERACTIVE PORTFOLIO</div>
          <h1 className="menu-hero-title">ArcByte OS</h1>
          <p className="menu-hero-text">
            A retro CRT portfolio with real projects, playable games, and a terminal.
            No commands needed — pick a section to get started.
          </p>
          <div className="menu-quickstart-actions">
            <button type="button" className="menu-quickstart-btn menu-quickstart-btn-primary" onClick={() => onNavigate('projects')}>View Projects</button>
            <button type="button" className="menu-quickstart-btn" onClick={() => onNavigate('about')}>About Me</button>
            <button type="button" className="menu-quickstart-btn" onClick={() => onNavigate('contact')}>Contact</button>
            <button type="button" className="menu-quickstart-btn" onClick={() => onNavigate('terminal')}>Open Terminal</button>
          </div>
        </div>
        <div className="menu-hero-right" aria-hidden="true">
          <pre className="menu-banner pulse-glow">{arcbyteArt.join('\n')}</pre>
        </div>
      </section>

      <div className="menu-status" aria-label="Current status">
        <span className="menu-status-label">NOW BUILDING</span>
        <span className="menu-status-text">{ABOUT.currentlyBuilding.title} — {ABOUT.currentlyBuilding.detail}</span>
        <button className="menu-status-link" onClick={() => onNavigate('changelog')}>View system log</button>
      </div>

      <div className="menu-section-head">
        <div>
          <div className="menu-section-title">Explore</div>
          <div className="menu-section-sub">Choose a section. Everything is clickable.</div>
        </div>
      </div>

      <div className="menu-grid">
        {ITEMS.map((item, i) => {
          const focused = nav.focused === i
          return (
            <div
              key={item.title}
              className={`menu-item ${focused ? 'focused' : ''}`}
              role="button"
              tabIndex={0}
              onClick={() => onNavigate(VIEW_MAP[item.title])}
              onMouseEnter={() => nav.setFocused(i)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onNavigate(VIEW_MAP[item.title])
                }
              }}
            >
              <div className="menu-item-meta">
                <span className="menu-item-icon">{item.icon}</span>
                <span className="menu-item-index">0{i + 1}</span>
              </div>
              <div className="menu-item-title-row">
                <div className="menu-item-title">{item.title}</div>
                <div className="menu-item-caret" aria-hidden="true">{focused ? spinChar : '›'}</div>
              </div>
              <div className="menu-item-desc">{item.description}</div>
              <div className="menu-item-cta">{focused ? 'Press Enter / Click to open' : 'Open'}</div>
            </div>
          )
        })}
      </div>

      <div className="menu-hint" aria-live="polite">
        <span className="menu-hint-kbd">Tip</span>
        Selected: <strong>{ITEMS[nav.focused]?.title}</strong>. Use mouse/touch, or arrow keys + Enter.
      </div>
    </div>
  )
}
