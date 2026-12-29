import { Press_Start_2P } from 'next/font/google'

export const pixelFont = Press_Start_2P({ weight: '400', subsets: ['latin'] })

const FRAMES = [
  ['..#.....#..', '...#...#...', '..#######..', '.##.###.##.', '###########', '#.#######.#', '#.#.....#.#', '...##.##...'],
  ['..#.....#..', '#..#...#..#', '#.#######.#', '###.###.###', '###########', '.#########.', '..#.....#..', '.#.......#.'],
]

export default function Sprite({ color, size = 44 }: { color: string; size?: number }) {
  return (
    <svg viewBox="0 0 11 8" width={size} fill={color} shapeRendering="crispEdges" aria-hidden="true">
      {FRAMES.map((frame, f) => (
        <g key={f} className={`ar-f${f}`}>
          {frame.flatMap((row, y) =>
            [...row].map((c, x) => c === '#' && <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />)
          )}
        </g>
      ))}
    </svg>
  )
}