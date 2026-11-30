'use client'

import { useEffect, useCallback } from 'react'
import { ABOUT } from '@/lib/data/about'
import { FEATURED_PROJECTS } from '@/lib/data/projects'
import { useSpin } from '@/lib/FrameTicker'

interface AboutSectionProps {
  onBack: () => void
}

function Prompt({ cmd, spin }: { cmd: string; spin: string }) {
  return (
    <div>
      <span className="about-prompt">willy@arcbyte-os:~$ </span>
      <span className="about-cmd">{cmd}</span>
      <span style={{ color: 'var(--arcbyte-green)' }}>{spin}</span>
    </div>
  )
}

export default function AboutSection({ onBack }: AboutSectionProps) {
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

  return (
    <div className="section about">
      <div className="section-header">
        <div className="section-title">╔══ ABOUT ══╗</div>
        <div className="section-divider">╚{'═'.repeat(46)}╝</div>
      </div>

      <div className="about-block">
        <Prompt cmd="cat about.txt" spin={spinChar} />
        <br />
        <div><span className="about-label">Name:</span> <span className="about-value">{ABOUT.name}</span></div>
        <div><span className="about-label">Handle:</span> <span className="about-value">@{ABOUT.handle}</span></div>
        <div><span className="about-label">Location:</span> <span className="about-value">{ABOUT.location}</span></div>
        <div><span className="about-label">Focus:</span> <span className="about-value">{ABOUT.tagline}</span></div>
      </div>

      <div className="about-block">
        <Prompt cmd="cat skills.txt" spin={spinChar} />
        <br />
        <div><span className="about-label">Stack:</span> <span className="about-value">{ABOUT.stack.join(', ')}</span></div>
        <div><span className="about-label">Focus:</span></div>
        {ABOUT.focus.map((f, i) => (
          <div key={i}>  <span className="about-value">{'>'} {f}</span></div>
        ))}
        <div><span className="about-label">Learning:</span> <span className="about-value">{ABOUT.learning.join(', ')}</span></div>
      </div>

      <div className="about-block">
        <Prompt cmd="cat bio.txt" spin={spinChar} />
        <br />
        {ABOUT.bio.map((line, i) => (
          <div key={i}><span className="about-value">{line}</span></div>
        ))}
      </div>

      <div className="about-block">
        <Prompt cmd="cat stats.txt" spin={spinChar} />
        <br />
        <div><span className="about-label">Repos:</span> <span className="about-value">{ABOUT.stats.repos}</span></div>
        <div><span className="about-label">Stars:</span> <span className="about-value">{ABOUT.stats.stars}</span></div>
        <div><span className="about-label">Followers:</span> <span className="about-value">{ABOUT.stats.followers}</span></div>
        <div><span className="about-label">Updated:</span> <span className="about-value">{ABOUT.stats.lastUpdated}</span></div>
      </div>

      <div className="about-block">
        <Prompt cmd="cat now.txt" spin={spinChar} />
        <br />
        <div><span className="about-label">Building:</span> <span className="about-value">{ABOUT.currentlyBuilding.title}</span></div>
        <div className="about-value">{ABOUT.currentlyBuilding.detail}</div>
        <div style={{ marginTop: 8 }}><span className="about-label">Featured:</span></div>
        {FEATURED_PROJECTS.map((p) => <div key={p.slug} className="about-value">{'> '}{p.name}</div>)}
      </div>

      <div className="about-block">
        <Prompt cmd="cat contact.txt" spin={spinChar} />
        <br />
        <div><span className="about-label">GitHub:</span> <a className="project-link" href={ABOUT.social.github} target="_blank" rel="noopener noreferrer">{ABOUT.social.github}</a></div>
        <div style={{ marginTop: 8 }}><span className="about-label">Discord:</span> <span className="about-value">{ABOUT.social.discord}</span></div>
        <div style={{ marginTop: 8 }}><span className="about-label">Email:</span> <a className="project-link" href={`mailto:${ABOUT.social.email}`}>{ABOUT.social.email}</a></div>
        <div style={{ marginTop: 8 }}><span className="about-label">Resume:</span> <a className="project-link" href={ABOUT.resumePath}>resume.txt</a></div>
      </div>

      <div className="about-philosophy">
        <span style={{ color: 'var(--arcbyte-green-dim)' }}>{'// '}</span>
        {ABOUT.philosophy}
      </div>

      <div className="back-link" role="button" tabIndex={0} onClick={onBack} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onBack() } }}>{'< cd /back  [ESC]'}</div>
    </div>
  )
}
