'use client'
import { useState, useEffect, useCallback } from 'react'
import dynamic from 'next/dynamic'
import CRTShell from '@/components/CRTShell'
import BootSequence from '@/components/BootSequence'
import ScanSequence from '@/components/ScanSequence'
import Neofetch from '@/components/neofetch/Neofetch'
import MainMenu from '@/components/menu/MainMenu'
import AboutSection from '@/components/sections/AboutSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import ProjectDetail from '@/components/sections/ProjectDetail'
import GamesSection from '@/components/sections/GamesSection'
import Terminal from '@/components/terminal/Terminal'
import ContactSection from '@/components/sections/ContactSection'
import ChangelogSection from '@/components/sections/ChangelogSection'
import BackButton from '@/components/ui/BackButton'
import { skullArt } from '@/lib/ascii-art/skull'
import { rotateSkullArt } from '@/lib/ascii-art/rotate-skull'
import { FrameTicker } from '@/lib/FrameTicker'
import { NavigationProvider, useNav } from '@/lib/NavigationProvider'

const GameLoading = () => (
  <div style={{ padding: 40, textAlign: 'center', color: 'var(--arcbyte-green-dim)' }}>
    [MOUNTING CARTRIDGE...]
  </div>
)

const SpaceInvaders = dynamic(() => import('@/components/games/SpaceInvaders'), { ssr: false, loading: GameLoading })
const Tetris = dynamic(() => import('@/components/games/Tetris'), { ssr: false, loading: GameLoading })
const PacMan = dynamic(() => import('@/components/games/PacMan'), { ssr: false, loading: GameLoading })
const Doom = dynamic(() => import('@/components/games/Doom'), { ssr: false, loading: GameLoading })

const BOOT_SEEN_KEY = 'arcbyte-boot-seen-v1'

// one list for views and their titles
const TITLES = {
  boot: 'Booting',
  scan: 'Scanning',
  menu: '',
  about: 'About',
  projects: 'Projects',
  'project-detail': 'Project',
  games: 'Games',
  'space-invaders': 'Space Invaders',
  tetris: 'Tetris',
  'pac-man': 'Pac-Man',
  doom: 'DOOM',
  terminal: 'Terminal',
  neofetch: 'System',
  contact: 'Contact',
  changelog: 'Changelog',
}

type View = keyof typeof TITLES
type ViewState = { view: View; slug?: string }

const isView = (v: string): v is View => Object.hasOwn(TITLES, v)

function viewFromHash(hash: string): ViewState {
  const h = hash.replace(/^#/, '')
  if (h.startsWith('project/')) {
    const raw = h.slice('project/'.length)
    try {
      return { view: 'project-detail', slug: decodeURIComponent(raw) }
    } catch {
      return { view: 'menu' }
    }
  }
  if (!isView(h) || h === 'boot' || h === 'scan' || h === 'project-detail') return { view: 'menu' }
  return { view: h }
}

function markBootSeen() {
  try { localStorage.setItem(BOOT_SEEN_KEY, '1') } catch {}
}

function AppContent() {
  const [state, setState] = useState<ViewState>({ view: 'boot' })
  const nav = useNav()

  // skip the intro for direct links and returning visitors
  useEffect(() => {
    const { hash } = window.location
    let seen = false
    try { seen = localStorage.getItem(BOOT_SEEN_KEY) === '1' } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (hash || seen) setState(viewFromHash(hash))
  }, [])

  const navigate = useCallback((view: string, data?: unknown) => {
    if (!isView(view)) return
    nav.setFocused(0)

    const slug = view === 'project-detail' && typeof data === 'string' ? data : undefined
    if (view === 'project-detail' && !slug) return

    if (view !== 'boot' && view !== 'scan') {
      const hash = slug ? `#project/${encodeURIComponent(slug)}` : `#${view}`
      try { history.pushState({ inApp: true }, '', hash) } catch {}
    }
    if (view === 'menu') markBootSeen()
    setState({ view, slug })
  }, [nav])

  const goBack = useCallback(() => {
    nav.setFocused(0)
    // only go back if the previous entry is part of this site
    if (window.history.state?.inApp) {
      window.history.back()
      return
    }
    window.history.replaceState({}, '', '#menu')
    setState({ view: 'menu' })
  }, [nav])

  useEffect(() => {
    const onPopState = () => {
      nav.setFocused(0)
      setState(viewFromHash(window.location.hash))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [nav])

  useEffect(() => {
    document.body.style.overflow = state.view === 'terminal' ? 'hidden' : ''
    const title = TITLES[state.view]
    document.title = title ? `${title} — ArcByte OS` : 'ArcByte OS'
  }, [state.view])

  const finishScan = () => {
    markBootSeen()
    try { history.replaceState({}, '', '#menu') } catch {}
    setState({ view: 'menu' })
  }

  const toGames = () => navigate('games')
  const { view, slug } = state

  return (
    <main>
      <CRTShell view={view}>
        {view === 'boot' && <BootSequence onComplete={() => setState({ view: 'scan' })} />}
        {view === 'scan' && <ScanSequence art={skullArt} artFrames={rotateSkullArt} onComplete={finishScan} />}
        {view === 'menu' && <MainMenu onNavigate={navigate} />}
        {view === 'about' && <AboutSection onBack={goBack} />}
        {view === 'projects' && (
          <ProjectsSection onBack={goBack} onSelectProject={(s) => navigate('project-detail', s)} />
        )}
        {view === 'project-detail' && slug && <ProjectDetail slug={slug} onBack={goBack} />}
        {view === 'games' && <GamesSection onBack={goBack} onPlayGame={(id) => navigate(id)} />}
        {view === 'space-invaders' && <SpaceInvaders onBack={toGames} />}
        {view === 'tetris' && <Tetris onBack={toGames} />}
        {view === 'pac-man' && <PacMan onBack={toGames} />}
        {view === 'doom' && <Doom onBack={toGames} />}
        {view === 'terminal' && <Terminal onBack={goBack} onNavigate={navigate} />}
        {view === 'neofetch' && (
          <>
            <Neofetch />
            <BackButton onBack={goBack} />
          </>
        )}
        {view === 'contact' && <ContactSection onBack={goBack} />}
        {view === 'changelog' && <ChangelogSection onBack={goBack} />}
      </CRTShell>
    </main>
  )
}

export default function Home() {
  return (
    <FrameTicker>
      <NavigationProvider>
        <AppContent />
      </NavigationProvider>
    </FrameTicker>
  )
}