'use client'
import { useEffect, useState, type KeyboardEvent, type ReactNode } from 'react'
import Typed, { termFont } from './Typed'
import PixelIcon, { type IconName } from './PixelIcon'
import './terminal.css'

export type Item = {
  label: string
  info: string
  icon: IconName
  group?: string
  preview?: ReactNode
  open: () => void
}

const focusFirst = (el: HTMLButtonElement | null) => el?.focus({ preventScroll: true })

export default function Screen({ title, path, items, onBack }: {
  title: ReactNode; path: string; items: Item[]; onBack?: () => void
}) {
  const [on, setOn] = useState(0)
  const [time, setTime] = useState('--:--:--')

  useEffect(() => {
    const id = setInterval(() => setTime(new Date().toLocaleTimeString('en-GB')), 1000)
    return () => clearInterval(id)
  }, [])

  const keys = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') return onBack?.()
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
    e.preventDefault()
    const buttons = e.currentTarget.querySelectorAll<HTMLButtonElement>('.tm-list .tm-item')
    const next = (on + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length
    buttons[next].focus()
  }

  return (
    <div className={`tm tm-wipe ${termFont.className}`} onKeyDown={keys}>
      <div className="tm-roll" />
      {title}
      <div className="tm-bar"><span>{path}</span><span>{time}</span></div>

      <div className="tm-panels">
        <nav className="tm-panel" data-title="FILES">
          <div className="tm-list">
            {items.map((item, i) => (
              <div key={item.label}>
                {item.group && item.group !== items[i - 1]?.group && <div>-- {item.group} --</div>}
                <button
                  className="tm-item"
                  data-on={on === i}
                  ref={i === 0 ? focusFirst : undefined}
                  onFocus={() => setOn(i)}
                  onMouseEnter={() => setOn(i)}
                  onClick={item.open}
                >
                  <PixelIcon name={item.icon} /> {item.label}
                </button>
              </div>
            ))}
          </div>
          {onBack && <button className="tm-item" onClick={onBack}>[ BACK ]</button>}
        </nav>

        <section className="tm-panel tm-out" data-title="INSPECT">
          <div key={on}>{items[on].preview ?? <PixelIcon name={items[on].icon} size={96} />}</div>
          <div><Typed key={`t${on}`} text={items[on].info} /></div>
        </section>
      </div>

      <div className="tm-bar"><span>↑↓ SELECT · ENTER OPEN</span><span>STATUS: ONLINE</span></div>
    </div>
  )
}