'use client'
import { useEffect, useState } from 'react'
import Sprite, { pixelFont } from './pixel/Sprite'
import './arcade.css'

const STEPS = 20

export default function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0)
  const ready = step >= STEPS

  useEffect(() => {
    if (ready) return
    const id = setTimeout(() => setStep((s) => s + 1), 200)
    return () => clearTimeout(id)
  }, [step, ready])

  return (
    <div className={`ar ar-load ${pixelFont.className}`}>
      <Sprite color="#05d9e8" size={110} />
      <div>INSERT COIN... {step * 5}%</div>
      <div className="ar-bar">
        {Array.from({ length: STEPS }, (_, i) => (
          <i key={i} style={{ background: i < step ? '#ffe600' : '#222' }} />
        ))}
      </div>
      {ready ? (
        <button autoFocus onClick={onComplete} style={{ fontSize: 20, padding: 16 }}>
          <span className="ar-blink">PRESS START</span>
        </button>
      ) : (
        <button onClick={onComplete} style={{ fontSize: 9 }}>SKIP</button>
      )}
    </div>
  )
}