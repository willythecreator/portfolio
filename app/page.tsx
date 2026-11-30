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
import { skullArt } from '@/lib/ascii-art/skull'
import { rotateSkullArt } from '@/lib/ascii-art/rotate-skull'
import { FrameTicker } from '@/lib/FrameTicker'
import { NavigationProvider, useNav } from '@/lib/NavigationProvider'

const GameLoading = () => (
  <div style={{ padding: '40px', textAlign: 'center', color: 'var(--arcbyte-green-dim)' }}>
    [MOUNTING CARTRIDGE...]
  </div>
)

const BOOT_SEEN_KEY = 'arcbyte-boot-seen-v1'

const SpaceInvaders = dynamic(() => import('@/components/games/SpaceInvaders'), { ssr: false, loading: GameLoading })
const Tetris = dynamic(() => import('@/components/games/Tetris'), { ssr: false, loading: GameLoading })
const PacMan = dynamic(() => import('@/components/games/PacMan'), { ssr: false, loading: GameLoading })
const Doom = dynamic(() => import('@/components/games/Doom'), { ssr: false, loading: GameLoading })

type ViewState =
  | { view: 'boot' }
  | { view: 'scan' }
  | { view: 'menu' }
  | { view: 'about' }
  | { view: 'projects' }
  | { view: 'project-detail'; slug: string }
  | { view: 'games' }
  | { view: 'space-invaders' }
  | { view: 'tetris' }
  | { view: 'pac-man' }
  | { view: 'doom' }
  | { view: 'terminal' }
  | { view: 'neofetch' }
  | { view: 'contact' }
  | { view: 'changelog' }

const TOP_VIEWS: Array<Exclude<ViewState, { view: 'project-detail' }>['view']> = [
  'menu', 'about', 'projects', 'games', 'space-invaders', 'tetris', 'pac-man', 'doom', 'terminal', 'neofetch', 'contact', 'changelog'
]

function viewFromHash(hash: string): ViewState {
  const h = hash.replace(/^#/, '')
  if (h.startsWith('project/')) return { view: 'project-detail', slug: decodeURIComponent(h.slice('project/'.length)) }
  if (h === 'menu' || h === '') return { view: 'menu' }
  if ((TOP_VIEWS as readonly string[]).includes(h)) return { view: h as Exclude<ViewState, { view: 'project-detail' }>['view'] }
  return { view: 'menu' }
}

function AppContent() {
  const [state, setState] = useState<ViewState>({ view: 'boot' })
  const nav = useNav()

  useEffect(() => {
    try {
      if (localStorage.getItem(BOOT_SEEN_KEY) === '1') {
        const id = window.setTimeout(() => setState({ view: 'menu' }), 0)
        return () => window.clearTimeout(id)
      }
    } catch {}
  }, [])

  const markBootSeen = useCallback(() => {
    try { localStorage.setItem(BOOT_SEEN_KEY, '1') } catch {}
  }, [])

  const navigate = useCallback((view: string, data?: unknown) => {
    nav.setFocused(0)
    if (view === 'project-detail' && typeof data === 'string') {
      try { history.pushState({ view: 'project-detail', slug: data }, '', `#project/${encodeURIComponent(data)}`) } catch {}
      setState({ view: 'project-detail', slug: data })
      return
    }
    const allowed: Array<ViewState['view']> = ['boot','scan','menu','about','projects','games','space-invaders','tetris','pac-man','doom','terminal','neofetch','contact','changelog']
    if (allowed.includes(view as ViewState['view'])) {
      const target = view as Exclude<ViewState, { view: 'project-detail' }>['view']
      if (target !== 'boot' && target !== 'scan') {
        try { history.pushState({ view: target }, '', target === 'menu' ? '#menu' : `#${target}`) } catch {}
      }
      if (target === 'menu') markBootSeen()
      setState({ view: target })
    }
  }, [nav, markBootSeen])

  const goBack = useCallback(() => {
    nav.setFocused(0)
    if (window.history.length > 1) {
      window.history.back()
      return
    }
    setState({ view: 'menu' })
  }, [nav])

  useEffect(() => {
    document.body.style.overflow = state.view === 'terminal' ? 'hidden' : ''
  }, [state.view])

  useEffect(() => {
    const onPopState = (e: PopStateEvent) => {
      nav.setFocused(0)
      const s = e.state as { view?: unknown; slug?: unknown } | null
      if (s?.view === 'project-detail' && typeof s.slug === 'string') {
        setState({ view: 'project-detail', slug: s.slug })
        return
      }
      if (typeof s?.view === 'string') {
        setState(viewFromHash('#' + s.view))
        return
      }
      setState(viewFromHash(window.location.hash))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [nav])

  useEffect(() => {
    const titles: Record<string, string> = {
      menu: 'ArcByte OS',
      about: 'About — ArcByte OS',
      projects: 'Projects — ArcByte OS',
      games: 'Games — ArcByte OS',
      terminal: 'Terminal — ArcByte OS',
      neofetch: 'System — ArcByte OS',
      contact: 'Contact — ArcByte OS',
      changelog: 'Changelog — ArcByte OS',
      'space-invaders': 'Space Invaders — ArcByte OS',
      tetris: 'Tetris — ArcByte OS',
      'pac-man': 'Pac-Man — ArcByte OS',
      doom: 'DOOM — ArcByte OS',
      boot: 'Booting — ArcByte OS',
      scan: 'Scanning — ArcByte OS',
    }
    document.title = state.view === 'project-detail' ? `Project — ArcByte OS` : (titles[state.view] || 'ArcByte OS')
  }, [state.view])

  return (
    <main>
      <CRTShell view={state.view}>
        {state.view === 'boot' && (
          <BootSequence onComplete={() => { markBootSeen(); setState({ view: 'scan' }) }} />
        )}
        {state.view === 'scan' && (
          <ScanSequence art={skullArt} artFrames={rotateSkullArt} onComplete={() => { markBootSeen(); try { history.replaceState({ view: 'menu' }, '', '#menu') } catch {} setState({ view: 'menu' }) }} />
        )}
        {state.view === 'menu' && (
          <MainMenu onNavigate={navigate} />
        )}
        {state.view === 'about' && (
          <AboutSection onBack={goBack} />
        )}
        {state.view === 'projects' && (
          <ProjectsSection
            onBack={goBack}
            onSelectProject={(slug) => navigate('project-detail', slug)}
          />
        )}
        {state.view === 'project-detail' && (
          <ProjectDetail slug={state.slug} onBack={goBack} />
        )}
        {state.view === 'games' && (
          <GamesSection
            onBack={goBack}
            onPlayGame={(id) => navigate(id)}
          />
        )}
        {state.view === 'space-invaders' && (
          <SpaceInvaders onBack={() => navigate('games')} />
        )}
        {state.view === 'tetris' && (
          <Tetris onBack={() => navigate('games')} />
        )}
        {state.view === 'pac-man' && (
          <PacMan onBack={() => navigate('games')} />
        )}
        {state.view === 'doom' && (
          <Doom onBack={() => navigate('games')} />
        )}
        {state.view === 'terminal' && (
          <Terminal onBack={goBack} onNavigate={navigate} />
        )}
        {state.view === 'neofetch' && (
          <>
            <Neofetch />
            <div className="back-link" role="button" tabIndex={0} onClick={goBack} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goBack() } }}>{'< cd /back  [ESC]'}</div>
          </>
        )}
        {state.view === 'contact' && <ContactSection onBack={goBack} />}
        {state.view === 'changelog' && <ChangelogSection onBack={goBack} />}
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
