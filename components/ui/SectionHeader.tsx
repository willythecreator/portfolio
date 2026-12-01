'use client'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  path: string
  onBack: () => void
  backLabel?: string
}

export default function SectionHeader({ title, subtitle, path, onBack, backLabel = 'Back to menu' }: SectionHeaderProps) {
  return (
    <div className="section-header">
      <div className="section-nav">
        <button type="button" className="section-nav-btn" onClick={onBack} aria-label={backLabel}>
          ← {backLabel}
        </button>
        <div className="section-nav-path" aria-label="Current location">{path}</div>
      </div>
      <h1 className="section-title">{title}</h1>
      {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
    </div>
  )
}
