import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { px, py, type Point } from '@/lib/scene-data'

type ArtLayerProps = {
  clip?: string
  mask?: string
  origin: Point
  className?: string
  style?: CSSProperties
}

// A full-size copy of the artwork, clipped or masked to one element so it can be
// animated in place. Animations only scale up (>= 1), so the copy always covers
// the original pixels underneath.
export function ArtLayer({ clip, mask, origin, className, style }: ArtLayerProps) {
  return (
    <span
      aria-hidden="true"
      className={cn('art-layer absolute inset-0 block', className)}
      style={{
        clipPath: clip,
        maskImage: mask,
        WebkitMaskImage: mask,
        transformOrigin: `${px(origin[0])} ${py(origin[1])}`,
        ...style,
      }}
    />
  )
}
