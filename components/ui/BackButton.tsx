'use client'

interface BackButtonProps {
  onBack: () => void
  label?: string
  shortcut?: string
}

export default function BackButton({ onBack, label = 'Back to menu', shortcut = 'Esc' }: BackButtonProps) {
  return (
    <button
      type="button"
      className="back-link"
      onClick={onBack}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onBack()
        }
      }}
    >
      <span>← {label}</span>
      {shortcut ? <span className="back-link-kbd">{shortcut}</span> : null}
    </button>
  )
}
