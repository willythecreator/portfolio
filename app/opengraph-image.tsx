import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'ArcByte OS — Willy portfolio'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#000a02',
          color: '#33ff66',
          padding: '48px',
          fontFamily: 'monospace',
          border: '2px solid #003315',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: '#1a8f3d' }}>
          <div>ARCBYTE OS v0.97</div>
          <div>SECTOR 7 — GRID 4491</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 72, letterSpacing: -1 }}>WILLY // willythecreator</div>
          <div style={{ fontSize: 34, color: '#c0ffd0' }}>systems . emulation . cosmos</div>
          <div style={{ fontSize: 26, color: '#1a8f3d' }}>C/C++ • GBA Emulator • Astrophysics Sims • CRT Web Portfolio</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: '#1a8f3d' }}>
          <div>github.com/willythecreator</div>
          <div>[ ACCESS GRANTED ]</div>
        </div>
      </div>
    ),
    size
  )
}