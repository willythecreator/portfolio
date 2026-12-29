'use client'
import { useEffect, useRef } from 'react'

export default function BlackHole() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const disk = Array.from({ length: 900 }, () => ({
      r: 1.2 + Math.random() ** 2 * 2.6,
      a: Math.random() * Math.PI * 2,
    }))
    let frame = 0
    let mx = 0, my = 0

    const move = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5
      my = e.clientY / window.innerHeight - 0.5
    }
    window.addEventListener('pointermove', move)

    const draw = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      const narrow = w < 600
      const cx = w * (narrow ? 0.5 : 0.7) + mx * 30
      const cy = h * (narrow ? 0.28 : 0.5) + my * 20
      const R = Math.min(w, h) * 0.17

      ctx.fillStyle = 'rgba(0,10,2,0.28)'
      ctx.fillRect(0, 0, w, h)

      const front: [number, number][] = []
      for (const p of disk) {
        p.a += 0.018 / p.r ** 1.5
        const cos = Math.cos(p.a), sin = Math.sin(p.a)
        const x = cx + cos * p.r * R
        const y = cy + sin * p.r * R * (0.22 + my * 0.15)
        ctx.fillStyle = p.r < 1.8 ? '#e4ffec' : '#25b84c'
        if (sin > 0) { front.push([x, y]); continue }
        ctx.fillRect(x, y, 1.5, 1.5)
        // light from the far side bends over the top
        const lens = R * (1 + (p.r - 1.2) * 0.2)
        ctx.fillRect(cx + cos * lens, cy + sin * lens, 1.5, 1.5)
      }

      ctx.beginPath()
      ctx.arc(cx, cy, R * 0.85, 0, Math.PI * 2)
      ctx.fillStyle = '#000'
      ctx.fill()
      ctx.strokeStyle = '#8dffac'
      ctx.lineWidth = 2
      ctx.stroke()

      ctx.fillStyle = '#d0ffdc'
      for (const [x, y] of front) ctx.fillRect(x, y, 1.6, 1.6)

      if (!still) frame = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" />
}