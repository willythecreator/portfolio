'use client'

import { useEffect, useCallback } from 'react'
import { GAMES } from '@/lib/data/games'
import { useNav } from '@/lib/NavigationProvider'
import SectionHeader from '@/components/ui/SectionHeader'
import BackButton from '@/components/ui/BackButton'

interface GamesSectionProps {
  onBack: () => void
  onPlayGame: (id: string) => void
}

export default function GamesSection({ onBack, onPlayGame }: GamesSectionProps) {
  const nav = useNav()
  const total = GAMES.length

  const handleKey = useCallback((e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft' || e.key === 'a') { e.preventDefault(); nav.move(-1, 0, 3, total) }
    else if (e.key === 'ArrowRight' || e.key === 'd') { e.preventDefault(); nav.move(1, 0, 3, total) }
    else if (e.key === 'ArrowUp' || e.key === 'w') { e.preventDefault(); nav.move(0, -1, 3, total) }
    else if (e.key === 'ArrowDown' || e.key === 's') { e.preventDefault(); nav.move(0, 1, 3, total) }
    else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      const game = GAMES[nav.focused]
      if (game?.status === 'playable') onPlayGame(game.id)
    }
    else if (e.key === 'Escape' || e.key === 'Backspace') {
      e.preventDefault()
      onBack()
    }
  }, [nav, total, onPlayGame, onBack])

  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  return (
    <div className="section">
      <SectionHeader
        title="Games"
        subtitle="Pick a game and press Play. Works with keyboard, mouse, or touch."
        path="Home / Games"
        onBack={onBack}
      />

      <div className="section-hint">
        Tip: use arrow keys/WASD to select, Enter to play, Esc to go back.
      </div>

      <div className="games-grid">
        {GAMES.map((game, i) => (
          <div
            key={game.id}
            className={`game-card ${nav.focused === i ? 'focused' : ''}`}
            role="button"
            tabIndex={0}
            aria-label={`${game.name} ${game.status === 'playable' ? 'playable' : 'coming soon'}`}
            onClick={() => game.status === 'playable' && onPlayGame(game.id)}
            onMouseEnter={() => nav.setFocused(i)}
            onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && game.status === 'playable') { e.preventDefault(); onPlayGame(game.id) } }}
          >
            <div className="game-card-top">
              <div className="game-card-title">{game.name}</div>
              <div className={`game-card-badge ${game.status === 'playable' ? 'is-playable' : ''}`}>{game.status === 'playable' ? 'READY' : 'SOON'}</div>
            </div>
            <div className="game-card-desc">{game.description}</div>
            <div className="game-card-status">
              {game.status === 'playable' ? '▶ Play now' : 'Coming soon'}
            </div>
          </div>
        ))}
      </div>

      <BackButton onBack={onBack} />
    </div>
  )
}
