'use client'

import { useEffect, useRef, useState } from 'react'
import { ChristmasScene } from './christmas-scene'
import { LetterPage } from './letter-page'
import { MagicTransition } from './magic-transition'

type Magic = { x: number; y: number; phase: 'flying' | 'vanishing' }

export function ChristmasExperience() {
  const [page, setPage] = useState<'tree' | 'letter'>('tree')
  const [magic, setMagic] = useState<Magic | null>(null)
  const timers = useRef<number[]>([])
  const running = useRef(false)

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), [])

  const startMagic = (origin: { x: number; y: number }) => {
    if (running.current) return
    running.current = true
    setMagic({ ...origin, phase: 'flying' })
    const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms))
    later(1500, () => {
      setPage('letter')
      window.scrollTo(0, 0)
    })
    later(1850, () => setMagic((m) => (m ? { ...m, phase: 'vanishing' } : m)))
    later(3300, () => {
      setMagic(null)
      running.current = false
    })
  }

  return (
    <>
      {page === 'tree' ? <ChristmasScene onSpecialOpen={startMagic} /> : <LetterPage onBack={() => setPage('tree')} />}
      {magic && <MagicTransition {...magic} />}
    </>
  )
}
