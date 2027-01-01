'use client'
import { useEffect, useRef } from 'react'

const C = ['#021006', '#0b3a18', '#16752f', '#2fd45c', '#c8ffd6']

export default function Scene() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const ctx = ref.current?.getContext('2d')
    if (!ctx) return
    let t = 0
    const box = (c: number, x: number, y: number, w: number, h: number) => {
      ctx.fillStyle = C[c]
      ctx.fillRect(Math.round(x), Math.round(y), w, h)
    }

    const draw = () => {
      t++
      box(0, 0, 0, 160, 90)
      // window, stars and black hole
      box(2, 8, 8, 56, 40); box(0, 10, 10, 52, 36)
      for (let i = 0; i < 22; i++) {
        if ((t + i * 7) % 30 > 4) box(3, 11 + (i * 23) % 50, 11 + (i * 17) % 34, 1, 1)
      }
      for (let i = 0; i < 70; i++) {
        const a = i * 0.9 + t * 0.09
        const r = 9 + (i % 9)
        box(i % 3 ? 3 : 4, 36 + Math.cos(a) * r, 28 + Math.sin(a) * r * 0.3, 1, 1)
      }
      box(0, 32, 23, 8, 9); box(0, 31, 25, 10, 5); box(4, 32, 22, 8, 1)
      box(2, 35, 10, 2, 13); box(2, 35, 33, 2, 13)
      // desk
      box(2, 4, 68, 152, 3); box(1, 10, 71, 4, 19); box(1, 146, 71, 4, 19)
      // monitor with scrolling code
      box(2, 92, 30, 52, 34); box(0, 95, 33, 46, 28); box(1, 112, 64, 12, 4)
      for (let i = 0; i < 6; i++) {
        const n = i + Math.floor(t / 8)
        box(3, 98 + (n % 3) * 3, 36 + i * 4, 8 + (n * 13) % 30, 1)
      }
      if (t % 8 < 4) box(4, 98, 58, 3, 2)
      // keyboard and mug with steam
      box(1, 82, 65, 30, 3)
      for (let i = 0; i < 9; i++) box((t + i * 5) % 11 < 2 ? 4 : 2, 84 + i * 3, 65, 2, 1)
      box(2, 132, 60, 8, 8); box(2, 140, 62, 2, 4)
      for (let i = 0; i < 4; i++) box(1, 135 + Math.sin((t + i * 5) / 4) * 2, 57 - i * 3, 1, 2)
      // chair and person typing
      box(1, 58, 52, 5, 30); box(1, 58, 78, 24, 4); box(1, 68, 82, 3, 8)
      box(2, 63, 52, 16, 26)
      box(3, 65, 38, 13, 14); box(1, 63, 35, 15, 7); box(1, 63, 42, 4, 6); box(0, 74, 44, 2, 2)
      const hand = t % 4 < 2 ? 0 : 1
      box(3, 72, 57, 9, 4); box(3, 79, 60, 8, 3); box(4, 86, 61 + hand, 4, 3)
    }

    draw()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(draw, 100)
    return () => clearInterval(id)
  }, [])

  return <canvas ref={ref} width={160} height={90} className="tm-scene" aria-label="Pixel art of a developer coding" />
}