'use client'
import { useEffect, useState, type KeyboardEvent } from 'react'
import Typed, { termFont } from '../Typed'
import PixelIcon, { type IconName } from '../PixelIcon'
import { FEATURED_PROJECTS, PUBLIC_PROJECTS } from '@/lib/data/projects'
import '../terminal.css'

const BANNER = String.raw`
 █████╗ ██████╗  ██████╗██████╗ ██╗   ██╗████████╗███████╗
██╔══██╗██╔══██╗██╔════╝██╔══██╗╚██╗ ██╔╝╚══██╔══╝██╔════╝
███████║██████╔╝██║     ██████╔╝ ╚████╔╝    ██║   █████╗
██╔══██║██╔══██╗██║     ██╔══██╗  ╚██╔╝     ██║   ██╔══╝
██║  ██║██║  ██║╚██████╗██████╔╝   ██║      ██║   ███████╗
╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═════╝    ╚═╝      ╚═╝   ╚══════╝`

type Item = { label: string; info: string; view: string; icon: IconName; slug?: string }

const ITEMS: Item[] = [
  ...[...new Set([...FEATURED_PROJECTS, ...PUBLIC_PROJECTS])].slice(0, 4).map((p) => ({
    label: `${p.slug}.bin`,
    info: `NAME: ${p.name}\nSTACK: ${p.tech.join(', ')}\n\n${p.description}`,
    view: 'project-detail',
    icon: 'chip' as const,
    slug: p.slug,
  })),
  { label: 'all_projects/', info: 'Full project archive.', view: 'projects', icon: 'folder' },
  { label: 'about.txt', info: 'Personnel file: Willy.', view: 'about', icon: 'user' },
  { label: 'shell.exe', info: 'Direct command line access.', view: 'terminal', icon: 'shell' },
  { label: 'games/', info: 'Recreational software.', view: 'games', icon: 'pad' },
  { label: 'contact.sys', info: 'Open a communication channel.', view: 'contact', icon: 'mail' },
]

export default function MainMenu({ onNavigate }: { onNavigate: (view: string, data?: unknown) => void }) {
  const [on, setOn] = useState(0)
  const [time, setTime] = useState('--:--:--')

  useEffect(() => {
    const id = setInterval(() => setTime(new Date().toLocaleTimeString('en-GB')), 1000)
    return () => clearInterval(id)
  }, [])

  const arrows = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
    e.preventDefault()
    const next = (on + (e.key === 'ArrowDown' ? 1 : -1) + ITEMS.length) % ITEMS.length
    e.currentTarget.querySelectorAll('button')[next].focus()
  }

  return (
    <div className={`tm ${termFont.className}`}>
      <div className="tm-roll" />
      <pre className="tm-art tm-banner" role="img" aria-label="ArcByte">{BANNER}</pre>
      <div className="tm-bar"><span>WILLY // DEVELOPER</span><span>{time}</span></div>

      <div className="tm-panels">
        <nav className="tm-panel" data-title="C:\ARCBYTE" onKeyDown={arrows}>
          {ITEMS.map((item, i) => (
            <button
              key={item.label}
              className="tm-item"
              data-on={on === i}
              autoFocus={i === 0}
              onFocus={() => setOn(i)}
              onMouseEnter={() => setOn(i)}
              onClick={() => onNavigate(item.view, item.slug)}
            >
              <PixelIcon name={item.icon} /> {item.label}
            </button>
          ))}
        </nav>

        <section className="tm-panel tm-out" data-title="INSPECT" aria-live="polite">
          <PixelIcon name={ITEMS[on].icon} size={96} />
          <div><Typed key={on} text={ITEMS[on].info} /></div>
        </section>
      </div>

      <div className="tm-bar"><span>↑↓ SELECT · ENTER OPEN</span><span>STATUS: ONLINE</span></div>
    </div>
  )
}