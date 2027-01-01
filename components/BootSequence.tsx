'use client'
import { useEffect, useState } from 'react'
import { rotateSkullArt } from '@/lib/ascii-art/rotate-skull'
import { termFont } from './Typed'
import './terminal.css'

const LOG = [
  'BIOS CHECK .......... OK',
  'MEMORY 640K ......... OK',
  'MOUNT /PROJECTS ..... OK',
  'BIOMETRIC SCAN ...... RUNNING',
  'SUBJECT ............. UNKNOWN',
  'CLEARANCE ........... GUEST',
]
const NOISE = '.:-=+*#'
const END = 60 // ticks of 80ms, about 5 seconds

export default function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [tick, setTick] = useState(0)
  const done = tick >= END

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 80)
    return () => clearInterval(id)
  }, [])

  const frame = rotateSkullArt[Math.floor(tick * 0.8) % rotateSkullArt.length]
  const scan = Math.floor((tick / 40) * frame.length)
  const art = frame.map((row, y) => {
    if (y < scan) return row
    if (y === scan) return '='.repeat(row.length)
    return [...row]
      .map(() => (tick > 0 && Math.random() < 0.06 ? NOISE[Math.floor(Math.random() * NOISE.length)] : ' '))
      .join('')
  }).join('\n')

  const filled = Math.min(20, Math.floor((tick / END) * 20))

  return (
    <div className={`tm ${termFont.className}`}>
      <div className="tm-roll" />
      <button autoFocus className="tm-boot" onClick={() => (done ? onComplete() : setTick(END))}>
        <pre className="tm-art tm-skull" aria-hidden="true">{art}</pre>
        <div className="tm-log">{LOG.slice(0, Math.floor(tick / 8) + 1).join('\n')}</div>
        <div>[{'█'.repeat(filled)}{'░'.repeat(20 - filled)}] {filled * 5}%</div>
        <div className="tm-cursor">{done ? 'PRESS ENTER OR TAP' : 'TAP TO SKIP'}</div>
      </button>
    </div>
  )
}