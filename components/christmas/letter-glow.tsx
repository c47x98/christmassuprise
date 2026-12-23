import { Star } from 'lucide-react'

const IMG_W = 1080
const IMG_H = 2340

// Positions (in source-image pixels) of the gold stars painted in the backdrop.
const STARS = [
  { x: 140, y: 128, s: 74 },
  { x: 102, y: 198, s: 40 },
  { x: 425, y: 45, s: 70 },
  { x: 750, y: 38, s: 66 },
  { x: 940, y: 128, s: 74 },
  { x: 976, y: 198, s: 40 },
]

// Soft bokeh lights painted in the backdrop.
const LIGHTS = [
  { x: 255, y: 135, s: 90 },
  { x: 620, y: 125, s: 50 },
  { x: 860, y: 172, s: 60 },
  { x: 115, y: 468, s: 50 },
  { x: 965, y: 518, s: 50 },
  { x: 125, y: 1020, s: 50 },
  { x: 955, y: 1088, s: 50 },
  { x: 110, y: 1590, s: 50 },
  { x: 970, y: 1660, s: 50 },
  { x: 130, y: 1890, s: 55 },
  { x: 940, y: 1920, s: 55 },
  { x: 265, y: 2092, s: 55 },
  { x: 820, y: 2090, s: 55 },
  { x: 665, y: 2165, s: 55 },
  { x: 430, y: 2245, s: 55 },
]

const SPARKLES = Array.from({ length: 22 }, (_, i) => {
  const left = i % 2 === 0
  return {
    x: left ? 4 + ((i * 7) % 12) : 84 + ((i * 5) % 12),
    y: 10 + ((i * 37) % 85),
    delay: (i * 0.53) % 4,
    dur: 3 + (i % 4),
  }
})

const pos = (x: number, y: number) => ({ left: `${(x / IMG_W) * 100}%`, top: `${(y / IMG_H) * 100}%` })

export function LetterGlow() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {LIGHTS.map((l, i) => (
        <span
          key={`l${i}`}
          className="letter-bokeh absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            ...pos(l.x, l.y),
            width: `${(l.s / IMG_W) * 100}%`,
            aspectRatio: '1',
            animationDelay: `${(i * 0.41) % 3}s`,
            animationDuration: `${2.4 + (i % 3) * 0.8}s`,
          }}
        />
      ))}
      {STARS.map((s, i) => (
        <span
          key={`s${i}`}
          className="letter-star-glow absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            ...pos(s.x, s.y),
            width: `${((s.s * 1.9) / IMG_W) * 100}%`,
            aspectRatio: '1',
            animationDelay: `${i * 0.37}s`,
          }}
        />
      ))}
      {SPARKLES.map((p, i) => (
        <span
          key={`p${i}`}
          className="letter-sparkle absolute"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
          }}
        >
          <Star className="size-2.5 fill-current text-gold" strokeWidth={0} />
        </span>
      ))}
    </div>
  )
}
