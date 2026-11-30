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
  { icon: '>_ ', title: 'TERMINAL', description: 'Interactive shell — commands, easter eggs, filesystem' },
  { icon: '// ', title: 'PROJECTS', description: `${PUBLIC_PROJECTS.length} public / ${PROJECTS.length} total — featured: ${featured}` },
  { icon: '>> ', title: 'GAMES', description: 'Playable CRT minigames — Invaders, Tetris, Pac-Man, DOOM' },
  { icon: '[] ', title: 'ABOUT', description: `Who is behind ArcByte OS — now building: ${ABOUT.currentlyBuilding.title}` },
  { icon: '<> ', title: 'CONTACT', description: 'Comms channel — GitHub, Discord, email, resume' },
  { icon: ':: ', title: 'SYSTEM', description: 'Neofetch and system log / changelog' },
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
      <pre className="menu-banner pulse-glow">{arcbyteArt.join('\n')}</pre>

      <div className="menu-header">
        <span style={{ color: 'var(--arcbyte-green-dim)' }}>{'╔' + '═'.repeat(64) + '╗'}</span>
        <br />
        <span>{'║ '}</span>
        <span style={{ color: 'var(--arcbyte-green-dim)' }}>{spinChar}</span>
        <span>{' ARCBYTE OS v0.97 '}</span>
        <span style={{ color: 'var(--arcbyte-green-dim)' }}>{spinChar}</span>
        <span>{' • NAV: ←↑↓→ / WASD • SEL: SPACE/ENTER • TAP ENABLED '}</span>
        <span>{'• MADE BY WILLY '}</span>
        <span style={{ color: 'var(--arcbyte-green-dim)' }}>{'║'}</span>
        <br />
        <span style={{ color: 'var(--arcbyte-green-dim)' }}>{'╚' + '═'.repeat(64) + '╝'}</span>
      </div>

      <div className="menu-status" aria-label="Current status">
        <span className="menu-status-label">NOW BUILDING:</span> {ABOUT.currentlyBuilding.title} — {ABOUT.currentlyBuilding.detail}
        <button className="menu-status-link" onClick={() => onNavigate('changelog')}>[SYSTEM LOG]</button>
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
              <div className="menu-item-top">
                {focused ? '╔' : '╠'}{'═'.repeat(22)}{focused ? '╗' : '╣'}
              </div>
              <div className="menu-item-icon">
                {focused ? spinChar : ' '} {item.icon}
              </div>
              <div className="menu-item-title">{item.title}</div>
              <div className="menu-item-desc">{item.description}</div>
              <div className="menu-item-bottom">
                {focused ? '╚' : '╚'}{'═'.repeat(22)}{focused ? '╝' : '╝'}
              </div>
            </div>
          )
        })}
      </div>

      <div className="menu-hint">
        {'─'.repeat(52)}<br />
        {' '}[{nav.focused + 1}/{total}] {ITEMS[nav.focused]?.title} — SPACE to open<br />
        {'─'.repeat(52)}
      </div>
    </div>
  )
}
