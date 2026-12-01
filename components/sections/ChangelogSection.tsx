'use client'

import { useEffect, useCallback } from 'react'
import SectionHeader from '@/components/ui/SectionHeader'
import BackButton from '@/components/ui/BackButton'

interface ChangelogSectionProps {
  onBack: () => void
}

const ENTRIES = [
  { date: '2026-05', title: 'Portfolio overhaul', items: ['Added contact/comms, changelog, SEO files, PWA icons', 'Project statuses and featured signals', 'Boot skip memory, better history, accessibility polish'] },
  { date: '2026-04', title: 'Game + mobile polish', items: ['Analog joystick and touch guard improvements', 'Responsive black hole ASCII and project visibility tweaks'] },
  { date: '2026-03', title: 'Arcade expansion', items: ['Space Invaders enhancements: levels, boss, weapons, powerups'] },
]

export default function ChangelogSection({ onBack }: ChangelogSectionProps) {
  const handleKey = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape' || e.key === 'Backspace' || e.key === 'ArrowLeft') {
      e.preventDefault(); onBack()
    }
  }, [onBack])

  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  return (
    <div className="section about">
      <SectionHeader
        title="System Log"
        subtitle="Recent updates and changes to ArcByte OS."
        path="Home / System Log"
        onBack={onBack}
      />
      {ENTRIES.map((e) => (
        <div key={e.date + e.title} className="about-block">
          <div><span className="about-label">{e.date}</span> <span className="about-value">{e.title}</span></div>
          {e.items.map((it, i) => <div key={i} className="about-value">{'> '}{it}</div>)}
        </div>
      ))}
      <BackButton onBack={onBack} />
    </div>
  )
}