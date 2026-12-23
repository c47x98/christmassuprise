'use client'

import { useCallback, useRef, useState } from 'react'
import { Snowflake } from 'lucide-react'
import { ArtLayer } from './art-layer'
import { Snowfall } from './snowfall'
import { GiftDialog } from './gift-dialog'
import {
  ART_H,
  ART_W,
  CANDY_CANES,
  GIFTS,
  HOLLY_CORNERS,
  LIGHTS,
  ORNAMENTS,
  SKY_STARS,
  TREE_STARS,
  softMask,
  polygon,
  px,
  py,
  type Gift,
} from '@/lib/scene-data'

type Burst = { id: number; x: number; y: number }

function Glow({ x, y, size, className, delay }: { x: number; y: number; size: string; className: string; delay: number }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full ${className}`}
      style={{ left: px(x), top: py(y), width: size, height: size, animationDelay: `${delay}s` }}
    />
  )
}

export function ChristmasScene({ onSpecialOpen }: { onSpecialOpen: (origin: { x: number; y: number }) => void }) {
  const [openGift, setOpenGift] = useState<Gift | null>(null)
  const [bursts, setBursts] = useState<Burst[]>([])
  const [heavySnow, setHeavySnow] = useState(false)
  const stageRef = useRef<HTMLDivElement>(null)

  const handleOpen = (gift: Gift) => {
    const burst = { id: Date.now(), x: gift.origin[0], y: gift.origin[1] - 60 }
    setBursts((b) => [...b, burst])
    window.setTimeout(() => setBursts((b) => b.filter((item) => item.id !== burst.id)), 1200)

    if (gift.special && stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect()
      onSpecialOpen({
        x: rect.left + (rect.width * gift.origin[0]) / ART_W,
        y: rect.top + (rect.height * (gift.origin[1] - 60)) / ART_H,
      })
      return
    }
    window.setTimeout(() => setOpenGift(gift), 350)
  }


  const handleClose = useCallback(() => setOpenGift(null), [])

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-background">
      <h1 className="sr-only">聖誕快樂 — 打開聖誕樹下的禮物</h1>

      <div ref={stageRef} className="stage absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <span aria-hidden="true" className="art-layer absolute inset-0 block" />

        {SKY_STARS.map(([x, y], i) => (
          <Glow key={`sky-${i}`} x={x} y={y} size="5%" className="glow-gold animate-twinkle" delay={(i * 0.37) % 3} />
        ))}

        {HOLLY_CORNERS.map((h, i) => (
          <ArtLayer
            key={h.id}
            mask={softMask(h.origin[0], h.origin[1], 300)}
            origin={h.origin}
            className="animate-sway"
            style={{ animationDelay: `${i * 0.8}s` }}
          />
        ))}

        <Glow x={960} y={150} size="16%" className="glow-gold-strong animate-star-glow" delay={0} />
        <span
          aria-hidden="true"
          className="star-rays pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 animate-spin-slow"
          style={{ left: px(960), top: py(150), width: '14%', aspectRatio: '1' }}
        />
        <ArtLayer
          mask={softMask(960, 150, 80)}
          origin={[960, 150]}
          className="animate-star-pulse"
        />

        {ORNAMENTS.map((o, i) => (
          <ArtLayer
            key={`orn-${i}`}
            mask={softMask(o.x, o.y - 4, o.r + 12)}
            origin={[o.x, o.y - o.r - 6]}
            className="animate-ornament"
            style={{ animationDelay: `${(i * 0.43) % 3}s` }}
          />
        ))}

        {CANDY_CANES.map(([x, y], i) => (
          <ArtLayer
            key={`cane-${i}`}
            mask={softMask(x, y, 34)}
            origin={[x, y - 24]}
            className="animate-ornament"
            style={{ animationDelay: `${i * 0.7}s` }}
          />
        ))}

        {TREE_STARS.map(([x, y], i) => (
          <Glow key={`tstar-${i}`} x={x} y={y} size="3.2%" className="glow-gold animate-twinkle" delay={i * 0.6} />
        ))}

        {LIGHTS.map(([x, y], i) => (
          <Glow
            key={`light-${i}`}
            x={x}
            y={y}
            size="1.3%"
            className={`light-bulb animate-blink ${i % 3 === 0 ? 'light-warm' : i % 3 === 1 ? 'light-gold' : 'light-white'}`}
            delay={(i % 6) * 0.25}
          />
        ))}

        <Snowfall heavy={heavySnow} />

        <div className="absolute inset-0">
          {GIFTS.map((gift, i) => (
            <button
              key={gift.id}
              type="button"
              aria-label={gift.special ? `打開特別的禮物：${gift.label}` : `打開${gift.label}`}
              onClick={() => handleOpen(gift)}
              className="gift-button pointer-events-none absolute inset-0 block cursor-pointer"
              style={{ transformOrigin: `${px(gift.origin[0])} ${py(gift.origin[1])}` }}
            >
              <ArtLayer
                clip={polygon(gift.points)}
                origin={gift.origin}
                className="pointer-events-auto animate-gift"
                style={{ animationDelay: `${i * 0.35}s` }}
              />
            </button>
          ))}
        </div>

        {bursts.map((b) => (
          <span
            key={b.id}
            aria-hidden="true"
            className="pointer-events-none absolute"
            style={{ left: px(b.x), top: py(b.y) }}
          >
            {Array.from({ length: 14 }, (_, i) => (
              <span
                key={i}
                className="burst-spark absolute block rounded-full"
                style={{ '--angle': `${(360 / 14) * i}deg` } as React.CSSProperties}
              />
            ))}
          </span>
        ))}

        <div
          className="absolute left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap"
          style={{ top: py(1004) }}
        >
          <p className="hint rounded-full bg-foreground/30 px-4 py-1.5 text-sm font-semibold text-snow backdrop-blur-sm">
            點一下禮物來打開它
          </p>
          <button
            type="button"
            aria-pressed={heavySnow}
            onClick={() => setHeavySnow((s) => !s)}
            className="snow-toggle flex items-center gap-2 rounded-full bg-snow px-4 py-1.5 text-sm font-bold text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-snow"
          >
            <Snowflake className="snow-icon size-4" aria-hidden="true" />
            {heavySnow ? '讓雪停下' : '下雪吧'}
          </button>
        </div>
      </div>

      <GiftDialog gift={openGift} onClose={handleClose} />
    </main>
  )
}
