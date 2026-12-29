'use client'
import { useEffect, useRef, useState } from 'react'
import './loader.css'

const WORD = 'ARCBYTE'
const NOISE = '01<>/#$%&*+=?'

export default function BootSequence({ onComplete }: { onComplete: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const done = useRef(onComplete)
  const [progress, setProgress] = useState(0)

  useEffect(() => { done.current = onComplete }, [onComplete])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = still ? 300 : 2800
    const stars = Array.from({ length: 320 }, () => ({
      a: Math.random() * Math.PI * 2,
      d: Math.random(),
    }))
    let frame = 0
    let finished = false
    let start = 0

    const finish = () => {
      if (finished) return
      finished = true
      done.current()
    }

    const draw = (now: number) => {
      start ||= now
      const t = Math.min((now - start) / duration, 1)
      const w = (canvas.width = canvas.clientWidth)
      const h = (canvas.height = canvas.clientHeight)
      const reach = Math.hypot(w, h) / 2
      for (const s of stars) {
        const d = (s.d + t * t * 3) % 1
        const r = d * d * reach
        const tail = r * (1 - 0.35 * t)
        ctx.strokeStyle = `rgba(120,255,160,${d})`
        ctx.beginPath()
        ctx.moveTo(w / 2 + Math.cos(s.a) * tail, h / 2 + Math.sin(s.a) * tail)
        ctx.lineTo(w / 2 + Math.cos(s.a) * r + 1, h / 2 + Math.sin(s.a) * r)
        ctx.stroke()
      }
      setProgress(t)
      if (t < 1) frame = requestAnimationFrame(draw)
      else finish()
    }

    const onKey = (e: KeyboardEvent) => {
      if (['Enter', 'Escape', ' '].includes(e.key)) { e.preventDefault(); finish() }
    }
    window.addEventListener('keydown', onKey)
    canvas.parentElement?.addEventListener('click', finish)
    frame = requestAnimationFrame(draw)
    const parent = canvas.parentElement

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('keydown', onKey)
      parent?.removeEventListener('click', finish)
    }
  }, [])

  const solved = Math.floor(progress * 1.3 * WORD.length)
  const title = [...WORD]
    .map((c, i) => (i < solved ? c : NOISE[Math.floor(Math.random() * NOISE.length)]))
    .join('')

  return (
    <div className="ld">
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="ld-center">
        <div className="ld-title">{title}</div>
        <div className="ld-bar"><i style={{ width: `${progress * 100}%` }} /></div>
        <div>{Math.round(progress * 100)}% · click or Enter to skip</div>
      </div>
    </div>
  )
}