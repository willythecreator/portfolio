'use client'
import Screen, { type Item } from '../Screen'
import Scene from '../Scene'

const BANNER = String.raw`
 █████╗ ██████╗  ██████╗██████╗ ██╗   ██╗████████╗███████╗
██╔══██╗██╔══██╗██╔════╝██╔══██╗╚██╗ ██╔╝╚══██╔══╝██╔════╝
███████║██████╔╝██║     ██████╔╝ ╚████╔╝    ██║   █████╗
██╔══██║██╔══██╗██║     ██╔══██╗  ╚██╔╝     ██║   ██╔══╝
██║  ██║██║  ██║╚██████╗██████╔╝   ██║      ██║   ███████╗
╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═════╝    ╚═╝      ╚═╝   ╚══════╝`

export default function MainMenu({ onNavigate }: { onNavigate: (view: string) => void }) {
  const go = (view: string) => () => onNavigate(view)
  const items: Item[] = [
    { label: 'projects/', info: 'Open and in construction.', icon: 'folder', open: go('projects') },
    { label: 'about.txt', info: 'Personnel file: Willy.', icon: 'user', open: go('about') },
    { label: 'shell.exe', info: 'Direct command line access.', icon: 'shell', open: go('terminal') },
    { label: 'games/', info: 'Recreational software.', icon: 'pad', open: go('games') },
    { label: 'contact.sys', info: 'Open a communication channel.', icon: 'mail', open: go('contact') },
  ]

  return (
    <Screen
      path="C:\ARCBYTE"
      items={items}
      title={<>
        <pre className="tm-art tm-banner" role="img" aria-label="ArcByte">{BANNER}</pre>
        <Scene />
      </>}
    />
  )
}