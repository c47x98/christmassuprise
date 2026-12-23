function seeded(seed: number) {
  let t = seed
  return () => {
    t = (t + 0x6d2b79f5) | 0
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

type Flake = {
  id: number
  left: number
  size: number
  duration: number
  delay: number
  drift: number
  opacity: number
}

function makeFlakes(seed: number, count: number, opts: { minSize: number; sizeRange: number; minDuration: number; durationRange: number; delay: (r: number) => number }): Flake[] {
  const rand = seeded(seed)
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: rand() * 100,
    size: opts.minSize + rand() * opts.sizeRange,
    duration: opts.minDuration + rand() * opts.durationRange,
    delay: opts.delay(rand()),
    drift: (rand() - 0.5) * 120,
    opacity: 0.5 + rand() * 0.5,
  }))
}

const LIGHT_FLAKES = makeFlakes(1224, 70, {
  minSize: 2,
  sizeRange: 5,
  minDuration: 9,
  durationRange: 12,
  delay: (r) => -r * 20,
})

const BLIZZARD_FLAKES = makeFlakes(2512, 220, {
  minSize: 3,
  sizeRange: 9,
  minDuration: 5,
  durationRange: 7,
  delay: (r) => r * 4,
})

function FlakeField({ flakes, className }: { flakes: Flake[]; className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ''}`}>
      {flakes.map((f) => (
        <span
          key={f.id}
          className="snowflake absolute -top-4 rounded-full bg-snow"
          style={
            {
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              '--drift': `${f.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}

export function Snowfall({ heavy = false }: { heavy?: boolean }) {
  return (
    <>
      <FlakeField flakes={LIGHT_FLAKES} />
      {heavy && <FlakeField flakes={BLIZZARD_FLAKES} className="blizzard" />}
    </>
  )
}
