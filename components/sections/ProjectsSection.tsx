'use client'
import Screen, { type Item } from '../Screen'
import { AsciiAnim, Pixels, WORKER } from '../PixelAnim'
import { PROJECTS } from '@/lib/data/projects'

interface Props {
  onBack: () => void
  onSelectProject: (slug: string) => void
}

const GROUPS = { public: 'OPEN', 'in-progress': 'IN CONSTRUCTION', private: 'LOCKED' }
const ORDER = Object.keys(GROUPS)

export default function ProjectsSection({ onBack, onSelectProject }: Props) {
  const items: Item[] = [...PROJECTS]
    .sort((a, b) => ORDER.indexOf(a.status) - ORDER.indexOf(b.status))
    .map((p) => ({
      label: `${p.slug}.bin`,
      group: GROUPS[p.status],
      icon: 'chip' as const,
      info: `NAME: ${p.name}\nSTACK: ${p.tech.join(', ')}\n\n${p.description}`,
      preview: p.asciiArtFrames
        ? <AsciiAnim frames={p.asciiArtFrames} delays={p.asciiFrameDelays} />
        : p.status === 'in-progress' ? <Pixels frames={WORKER} width={110} /> : undefined,
      open: () => onSelectProject(p.slug),
    }))

  return <Screen path="C:\ARCBYTE\PROJECTS" title={<h1>PROJECTS</h1>} items={items} onBack={onBack} />
}