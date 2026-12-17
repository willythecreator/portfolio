'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { PROJECTS, CATEGORIES, getProjectStatusLabel, type ProjectCategory, type ProjectStatus } from '@/lib/data/projects'
import { useNav } from '@/lib/NavigationProvider'
import SectionHeader from '@/components/ui/SectionHeader'
import BackButton from '@/components/ui/BackButton'

interface ProjectsSectionProps {
  onBack: () => void
  onSelectProject: (slug: string) => void
}

const ALL_TABS: (ProjectCategory | 'All')[] = ['All', ...CATEGORIES]
const STATUS_ORDER: Array<ProjectStatus | 'all'> = ['all', 'public', 'in-progress', 'private']

export default function ProjectsSection({ onBack, onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'All'>('All')
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | 'all'>('all')
  const nav = useNav()

  const filtered = useMemo(() => {
    const byCat = activeCategory === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === activeCategory)
    return statusFilter === 'all' ? byCat : byCat.filter(p => p.status === statusFilter)
  }, [activeCategory, statusFilter])

  const totalItems = filtered.length

  const handleKey = useCallback((e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft' || e.key === 'a') { e.preventDefault(); nav.move(-1, 0, 3, totalItems) }
    else if (e.key === 'ArrowRight' || e.key === 'd') { e.preventDefault(); nav.move(1, 0, 3, totalItems) }
    else if (e.key === 'ArrowUp' || e.key === 'w') { e.preventDefault(); nav.move(0, -1, 3, totalItems) }
    else if (e.key === 'ArrowDown' || e.key === 's') { e.preventDefault(); nav.move(0, 1, 3, totalItems) }
    else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      const project = filtered[nav.focused]
      if (project?.status === 'public') onSelectProject(project.slug)
    }
    else if (e.key === 'Escape' || e.key === 'Backspace') {
      e.preventDefault()
      onBack()
    }
    else if (e.key === 'Tab') {
      e.preventDefault()
      const currentIdx = ALL_TABS.indexOf(activeCategory)
      const nextIdx = e.shiftKey
        ? (currentIdx - 1 + ALL_TABS.length) % ALL_TABS.length
        : (currentIdx + 1) % ALL_TABS.length
      setActiveCategory(ALL_TABS[nextIdx])
      nav.setFocused(0)
    }
  }, [nav, totalItems, filtered, onSelectProject, onBack, activeCategory])

  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  return (
    <div className="section">
      <SectionHeader
        title="Projects"
        subtitle="Browse what I’ve built. Public projects open for details; in-progress/private items are listed but locked."
        path="Home / Projects"
        onBack={onBack}
      />

      <div className="projects-tabs">
        {ALL_TABS.map(cat => {
          const count = cat === 'All' ? PROJECTS.length : PROJECTS.filter(p => p.category === cat).length
          const isActive = activeCategory === cat
          return (
            <button
              key={cat}
              type="button"
              className={`projects-tab ${isActive ? 'active' : ''}`}
              onClick={() => { setActiveCategory(cat); nav.setFocused(0) }}
            >
              {cat} ({count})
            </button>
          )
        })}
      </div>

      <div className="projects-tabs" style={{ marginTop: -4 }}>
        {STATUS_ORDER.map(s => (
          <button
            key={s}
            type="button"
            className={`projects-tab ${statusFilter === s ? 'active' : ''}`}
            onClick={() => { setStatusFilter(s); nav.setFocused(0) }}
          >
            {s === 'all' ? 'ALL STATUS' : getProjectStatusLabel(s)}
          </button>
        ))}
      </div>

      <div className="section-hint">
        Click a project card to open it. Locked projects are visible but not open yet.
      </div>

      <div className="projects-grid">
        {filtered.map((project, i) => {
          const locked = project.status !== 'public'
          return (
            <div
              key={project.slug}
              className={`project-card ${nav.focused === i ? 'focused' : ''} ${locked ? 'locked' : ''}`}
              role="button"
              tabIndex={0}
              aria-label={`${project.name} ${getProjectStatusLabel(project.status)}`}
              onClick={() => !locked && onSelectProject(project.slug)}
              onMouseEnter={() => nav.setFocused(i)}
              onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && !locked) { e.preventDefault(); onSelectProject(project.slug) } }}
            >
              <div className="project-card-topline">
                <div className="project-card-name">{project.name}</div>
                <span className={`project-status project-status-${project.status}`}>{getProjectStatusLabel(project.status)}</span>
              </div>
              <div className="project-card-desc">{project.description}</div>
              <div className="project-card-tech">{project.tech.join(' / ')}</div>
              {project.featured && <div className="project-card-featured">★ Featured</div>}
              <div className={`project-card-cta ${locked ? 'is-locked' : ''}`}>
                {locked ? 'Locked for now' : 'Open project →'}
              </div>
            </div>
          )
        })}
      </div>

      <BackButton onBack={onBack} />
    </div>
  )
}
