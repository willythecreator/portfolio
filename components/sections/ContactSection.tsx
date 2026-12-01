'use client'

import { useEffect, useCallback } from 'react'
import { ABOUT } from '@/lib/data/about'
import { useSpin } from '@/lib/FrameTicker'
import SectionHeader from '@/components/ui/SectionHeader'
import BackButton from '@/components/ui/BackButton'

interface ContactSectionProps {
  onBack: () => void
}

export default function ContactSection({ onBack }: ContactSectionProps) {
  const spinChar = useSpin(10)

  const handleKey = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape' || e.key === 'Backspace' || e.key === 'ArrowLeft') {
      e.preventDefault()
      onBack()
    }
  }, [onBack])

  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  const rows = [
    { label: 'GitHub', value: ABOUT.social.github, href: ABOUT.social.github },
    { label: 'Discord', value: ABOUT.social.discord, href: `https://discord.com/users/${ABOUT.social.discord}` },
    { label: 'Email', value: ABOUT.social.email, href: `mailto:${ABOUT.social.email}` },
    { label: 'Resume', value: 'resume.txt', href: ABOUT.resumePath },
  ]

  return (
    <div className="section about">
      <SectionHeader
        title="Contact"
        subtitle="Easy ways to reach me. Click any link below."
        path="Home / Contact"
        onBack={onBack}
      />

      <div className="about-block">
        <div><span className="about-prompt">willy@arcbyte-os:~$ </span><span className="about-cmd">open /dev/comms</span><span style={{ color: 'var(--arcbyte-green)' }}>{spinChar}</span></div>
        <br />
        <div className="about-value" style={{ marginBottom: 10 }}>
          Open to interesting projects, collaboration, and systems/emulation conversations.
        </div>
        {rows.map((r) => (
          <div key={r.label} style={{ marginBottom: 6 }}>
            <span className="about-label">{r.label}:</span>{' '}
            <a className="project-link" href={r.href} target={r.href.startsWith('http') ? '_blank' : undefined} rel={r.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
              {r.value}
            </a>
          </div>
        ))}
      </div>

      <div className="about-block">
        <div><span className="about-prompt">willy@arcbyte-os:~$ </span><span className="about-cmd">cat transmission.txt</span></div>
        <br />
        <div className="about-value">Preferred channel: GitHub issues/DMs or Discord.</div>
        <div className="about-value">Include context, goal, and timeline for fastest response.</div>
      </div>

      <BackButton onBack={onBack} />
    </div>
  )
}