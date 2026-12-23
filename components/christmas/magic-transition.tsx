'use client'

import { useState } from 'react'
import { Snowflake, Star } from 'lucide-react'

type Kind = 'star' | 'snow' | 'sparkle' | 'ball'

type Particle = {
  id: number
  kind: Kind
  left: number
  top: number
  size: number
  dx: number
  dy: number
  rot: number
  spin: number
  delay: number
  vanishDelay: number
  tone: number
}

const KINDS: Kind[] = ['star', 'snow', 'sparkle', 'star', 'snow', 'ball']

const rand = (min: number, max: number) => min + Math.random() * (max - min)

function makeParticles(originX: number, originY: number, count: number): Particle[] {
  const w = window.innerWidth
  const h = window.innerHeight
  return Array.from({ length: count }, (_, id) => {
    const kind = KINDS[id % KINDS.length]
    const left = rand(-6, 106)
    const top = rand(-6, 106)
    return {
      id,
      kind,
      left,
      top,
      size: kind === 'sparkle' ? rand(2, 5) : kind === 'ball' ? rand(3, 7) : rand(5, 15),
      dx: originX - (left / 100) * w,
      dy: originY - (top / 100) * h,
      rot: rand(-540, 540),
      spin: rand(2.5, 6) * (Math.random() > 0.5 ? 1 : -1),
      delay: rand(0, 0.5),
      vanishDelay: rand(0, 0.65),
      tone: Math.floor(rand(0, 3)),
    }
  })
}

function ParticleShape({ kind, tone }: { kind: Kind; tone: number }) {
  if (kind === 'star') {
    return <Star className={`size-full ${tone === 2 ? 'text-snow' : 'text-gold'} fill-current drop-shadow-glow`} strokeWidth={1} />
  }
  if (kind === 'snow') {
    return <Snowflake className="size-full text-snow drop-shadow-glow" strokeWidth={1.75} />
  }
  if (kind === 'ball') {
    return <span className={`magic-ball block size-full rounded-full ${tone === 0 ? 'magic-ball-red' : tone === 1 ? 'magic-ball-gold' : 'magic-ball-green'}`} />
  }
  return <span className="magic-sparkle block size-full rounded-full" />
}

export function MagicTransition({ x, y, phase }: { x: number; y: number; phase: 'flying' | 'vanishing' }) {
  const [particles] = useState(() => makeParticles(x, y, 120))
  const vanishing = phase === 'vanishing'

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      style={{ '--ox': `${x}px`, '--oy': `${y}px` } as React.CSSProperties}
    >
      <span className={`magic-wash absolute inset-0 block ${vanishing ? 'magic-wash-out' : ''}`} />
      <span className="magic-flash absolute inset-0 block" />

      {particles.map((p) => (
        <span
          key={p.id}
          className="magic-particle absolute block"
          style={
            {
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size}vmin`,
              height: `${p.size}vmin`,
              marginLeft: `${-p.size / 2}vmin`,
              marginTop: `${-p.size / 2}vmin`,
              '--dx': `${p.dx}px`,
              '--dy': `${p.dy}px`,
              '--rot': `${p.rot}deg`,
              animationDelay: `${p.delay}s`,
            } as React.CSSProperties
          }
        >
          <span
            className={`block size-full ${vanishing ? 'magic-vanish' : ''}`}
            style={{ animationDelay: `${p.vanishDelay}s` }}
          >
            <span className="magic-spin block size-full" style={{ animationDuration: `${Math.abs(p.spin)}s`, animationDirection: p.spin > 0 ? 'normal' : 'reverse' }}>
              <ParticleShape kind={p.kind} tone={p.tone} />
            </span>
          </span>
        </span>
      ))}
    </div>
  )
}
