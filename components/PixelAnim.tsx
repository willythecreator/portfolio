'use client'
import { useEffect, useState } from 'react'

function useLoop(length: number, delays: number[] | number) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const ms = Array.isArray(delays) ? delays[i % delays.length] || 150 : delays
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setTimeout(() => setI((i + 1) % length), Math.max(ms, 60))
    return () => clearTimeout(id)
  }, [i, length, delays])
  return i % length
}

export function Pixels({ frames, width = 160 }: { frames: string[][]; width?: number }) {
  const frame = frames[useLoop(frames.length, 300)]
  return (
    <svg className="tm-sprite" viewBox={`0 0 ${frame[0].length} ${frame.length}`} width={width}
      fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
      {frame.flatMap((row, y) =>
        [...row].map((c, x) => c === '#' && <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />)
      )}
    </svg>
  )
}

export function AsciiAnim({ frames, delays = 150 }: { frames: string[][]; delays?: number[] | number }) {
  const rows = frames[useLoop(frames.length, delays)]
  const width = rows[0].length * 6
  return (
    <svg className="tm-preview" viewBox={`0 0 ${width} ${rows.length * 10}`} fill="currentColor" aria-hidden="true">
      {rows.map((row, i) => (
        <text key={i} y={(i + 1) * 10 - 2} textLength={width} lengthAdjust="spacingAndGlyphs"
          fontFamily="Courier New, monospace" fontSize="10" style={{ whiteSpace: 'pre', textTransform: 'none' }}>
          {row}
        </text>
      ))}
    </svg>
  )
}

export const WORKER = [
  ['..###..##', '.#####.##', '..###..#.', '...#..#..', '.#####...', '...#.....', '..#.#....', '.##.##...'],
  ['..###....', '.#####...', '..###....', '...#.....', '.######..', '...#..###', '..#.#..##', '.##.##...'],
]

const BODY = [
  '.##########.', '############', '############', '#####..#####',
  '#####..#####', '######.#####', '############', '.##########.',
]
const SHACKLE = ['...######...', '..##....##..', '..##....##..', '..##....##..']
const CLOSED = ['............', ...SHACKLE, ...BODY]
const shift = (left: string, right: string) => CLOSED.map((r) => (left + r + right).slice(1, 13))
const OPENING = [...SHACKLE, '..##........', ...BODY]

export const LOCK = [CLOSED, CLOSED, CLOSED, OPENING, CLOSED, shift('..', ''), shift('', '..'), CLOSED]