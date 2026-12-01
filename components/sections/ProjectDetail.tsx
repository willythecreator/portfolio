'use client'

import { useEffect, useCallback, useState, useMemo, type CSSProperties } from 'react'
import { PROJECTS, getProjectStatusLabel } from '@/lib/data/projects'
import { useFrame } from '@/lib/FrameTicker'
import SectionHeader from '@/components/ui/SectionHeader'
import BackButton from '@/components/ui/BackButton'

interface ProjectDetailProps {
  slug: string
  onBack: () => void
}

export default function ProjectDetail({ slug, onBack }: ProjectDetailProps) {
  const project = PROJECTS.find(p => p.slug === slug)
  const frame = useFrame()

  const [startFrame] = useState(frame)

  const hasAnimation = project?.asciiArtFrames && project.asciiArtFrames.length > 0

  // Measure the art grid once so it can be scaled to the container width
  // without distorting it (see .project-detail-ascii in globals.css).
  const artCols = useMemo(() => {
    const frames = project?.asciiArtFrames
    if (!frames || frames.length === 0) return null
    return frames[0].reduce((max, line) => Math.max(max, line.length), 1)
  }, [project])

  const currentFrame = (() => {
    if (!hasAnimation) return 0
    const frames = project!.asciiArtFrames!
    const delays = project!.asciiFrameDelays
    const n = frames.length
    if (delays && delays.length === n) {
      const total = delays.reduce((a, b) => a + b, 0)
      if (total === 0) return 0
      const elapsed = (Math.max(0, frame - startFrame) / 30) * 1000
      let t = elapsed % total
      for (let i = 0; i < n; i++) {
        t -= delays[i]
        if (t < 0) return i
      }
      return n - 1
    }
    return frame % n
  })()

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

  if (!project) {
    return (
      <div className="section">
        <SectionHeader title="Project not found" subtitle="That project link doesn’t exist." path="Home / Projects / ?" onBack={onBack} backLabel="Back to projects" />
        <BackButton onBack={onBack} label="Back to projects" />
      </div>
    )
  }

  const asciiContent = hasAnimation
    ? project.asciiArtFrames![currentFrame].join('\n')
    : null

  const infoPanel = (
    <div className="project-detail-info frame frame-focused" data-label="[ DETAILS ]">
      <div className="project-detail-name">{project.name}</div>
      <div className="project-detail-meta">Category: <span>{project.category}</span></div>
      <div className="project-detail-meta">Status: <span>{getProjectStatusLabel(project.status)}</span></div>
      <div className="project-detail-meta">Tech: <span>{project.tech.join(', ')}</span></div>
      <div className="project-detail-desc">{project.longDescription}</div>
      {project.highlights?.length ? (
        <div className="project-detail-meta" style={{ marginTop: 10 }}>
          Highlights:
          {project.highlights.map((h) => <div key={h} className="about-value">{'> '}{h}</div>)}
        </div>
      ) : null}
      <div className="project-detail-links">
        {project.github && <a className="project-link" href={project.github} target="_blank" rel="noopener noreferrer">[GitHub]</a>}
        {project.status !== 'public' && <span className="project-card-lock-note">This project is listed as {getProjectStatusLabel(project.status).toLowerCase()}.</span>}
      </div>
    </div>
  )

  return (
    <div className="section">
      <SectionHeader
        title={project.name}
        subtitle={project.description}
        path={`Home / Projects / ${project.name}`}
        onBack={onBack}
        backLabel="Back to projects"
      />

      {hasAnimation ? (
        <div className="project-detail" style={{ flexWrap: 'wrap', flexDirection: 'column' }}>
          <div className="project-detail-ascii frame frame-focused" data-label="[ VISUALIZATION ]">
            <pre
              className="ascii-art"
              aria-label={`${project.name} ASCII visualization`}
              style={artCols ? ({ '--ascii-cols': artCols } as CSSProperties) : undefined}
            >
              {asciiContent}
            </pre>
          </div>
          {infoPanel}
        </div>
      ) : (
        <div className="project-detail-single">
          {infoPanel}
        </div>
      )}

      <BackButton onBack={onBack} label="Back to projects" />
    </div>
  )
}
