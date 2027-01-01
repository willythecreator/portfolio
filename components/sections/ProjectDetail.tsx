'use client'
import Screen, { type Item } from '../Screen'
import { AsciiAnim, Pixels, LOCK, WORKER } from '../PixelAnim'
import { PROJECTS, getProjectStatusLabel } from '@/lib/data/projects'

export default function ProjectDetail({ slug, onBack }: { slug: string; onBack: () => void }) {
  const p = PROJECTS.find((x) => x.slug === slug)
  if (!p) return <Screen path="C:\ERROR" title={<h1>FILE NOT FOUND</h1>} onBack={onBack}
    items={[{ label: 'return', info: 'No such project.', icon: 'folder', open: onBack }]} />

  const items: Item[] = [
    { label: 'readme.txt', info: p.longDescription, icon: 'folder', open: () => {} },
    { label: 'stack.cfg', info: p.tech.join('\n'), icon: 'chip', open: () => {} },
    { label: 'status.log', info: `${getProjectStatusLabel(p.status)}\n${p.category}`, icon: 'shell', open: () => {} },
  ]
  if (p.highlights?.length) {
    items.push({ label: 'features.txt', info: p.highlights.map((h) => `> ${h}`).join('\n'), icon: 'user', open: () => {} })
  }
  if (p.github) {
    const url = p.github
    items.push({ label: 'source.lnk', info: 'Open the code on GitHub.', icon: 'mail',
      open: () => window.open(url, '_blank', 'noopener,noreferrer') })
  }

  const art = p.status === 'private' ? <Pixels frames={LOCK} width={120} />
    : p.asciiArtFrames ? <AsciiAnim frames={p.asciiArtFrames} delays={p.asciiFrameDelays} />
    : p.status === 'in-progress' ? <Pixels frames={WORKER} /> : null

  return <Screen path={`C:\\ARCBYTE\\PROJECTS\\${p.slug}`} items={items} onBack={onBack}
    title={<><h1>{p.name}</h1>{art}</>} />
}