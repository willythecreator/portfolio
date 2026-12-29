'use client'
import { useEffect, useRef } from 'react'

export default function BlackHole() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const stars = Array.from({ length: 450 }, () => ({
      r: 1.15 + Math.random() ** 2 * 3,
      a: Math.random() * Math.PI * 2,
    }))
    let frame = 0

    const draw = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      const narrow = w < 600
      const cx = w * (narrow ? 0.5 : 0.72)
      const cy = h * (narrow ? 0.28 : 0.5)
      const R = Math.min(w, h) * 0.17

      // translucent fill leaves trails
      ctx.fillStyle = 'rgba(0, 10, 2, 0.25)'
      ctx.fillRect(0, 0, w, h)

      for (const s of stars) {
        s.a += 0.012 / s.r ** 1.5 // Kepler: inner orbits are faster
        const x = cx + Math.cos(s.a) * s.r * R
        const y = cy + Math.sin(s.a) * s.r * R * 0.32
        ctx.fillStyle = s.r < 1.7 ? '#d8ffe2' : '#2fd45c'
        ctx.fillRect(x, y, 1.6, 1.6)
      }

      // shadow and photon ring
      ctx.beginPath()
      ctx.arc(cx, cy, R * 0.8, Math.PI, Math.PI * 2)
      ctx.fillStyle = '#000'
      ctx.fill()
      ctx.strokeStyle = '#33ff66'
      ctx.lineWidth = 2
      ctx.stroke()

      if (!still) frame = requestAnimationFrame(draw)
    }

    draw()
    return () => cancelAnimationFrame(frame)
  }, [])

  return <canvas ref={ref} aria-hidden="true" />
}