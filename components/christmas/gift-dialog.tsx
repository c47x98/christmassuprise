'use client'

import { useEffect, useRef } from 'react'
import { Gift as GiftIcon, X } from 'lucide-react'
import type { Gift } from '@/lib/scene-data'

type GiftDialogProps = {
  gift: Gift | null
  onClose: () => void
}

export function GiftDialog({ gift, onClose }: GiftDialogProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!gift) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [gift, onClose])

  if (!gift) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-6 backdrop-blur-sm animate-in fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        lang="zh-Hant"
        aria-modal="true"
        aria-labelledby="gift-title"
        aria-describedby="gift-message"
        className="gift-card relative flex w-full max-w-sm flex-col items-center gap-4 rounded-3xl border-4 border-accent bg-card px-8 pt-12 pb-8 text-center text-card-foreground animate-in zoom-in-75 fade-in duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="absolute -top-8 flex size-16 items-center justify-center rounded-full border-4 border-card bg-primary text-primary-foreground">
          <GiftIcon className="size-7" aria-hidden="true" />
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
          aria-label="關閉禮物"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
        <p className="text-sm font-semibold tracking-widest text-secondary">你打開了一份禮物</p>
        <h2 id="gift-title" className="font-sans text-3xl font-bold tracking-wide text-balance text-primary">
          {gift.title}
        </h2>
        <p id="gift-message" className="leading-relaxed text-pretty">
          {gift.message}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-2 rounded-full bg-secondary px-6 py-3 font-semibold text-secondary-foreground transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
        >
          聖誕快樂！
        </button>
      </div>
    </div>
  )
}
