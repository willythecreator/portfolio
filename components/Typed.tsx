'use client'
import { useEffect, useState } from 'react'
import { VT323 } from 'next/font/google'

export const termFont = VT323({ weight: '400', subsets: ['latin'] })

export function useTyped(text: string, ms: number) {
  const [n, setN] = useState(0)

  useEffect(() => {
    if (n >= text.length) return
    const id = setTimeout(() => setN(n + 1), ms)
    return () => clearTimeout(id)
  }, [n, text, ms])

  return { shown: text.slice(0, n), done: n >= text.length, skip: () => setN(text.length) }
}

export default function Typed({ text }: { text: string }) {
  const { shown } = useTyped(text, 14)
  return <span className="tm-cursor">{shown}</span>
}