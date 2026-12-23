'use client'

import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'
import { LETTER } from '@/lib/letter'
import { LetterGlow } from './letter-glow'

export function LetterPage({ onBack }: { onBack: () => void }) {
  const lines = [LETTER.greeting, ...LETTER.paragraphs]

  return (
    <main className="letter-page relative min-h-dvh w-full bg-mint">
      <h1 className="sr-only">給你的聖誕信</h1>

      <div className="letter-frame relative mx-auto">
        <LetterGlow />
        <div className="absolute inset-0 flex items-center justify-center px-[12%] pt-[16%] pb-[21%]">
          <article
            tabIndex={0}
            aria-label="聖誕信"
            className="parchment relative flex h-full w-full flex-col overflow-y-auto px-6 py-8 font-serif text-foreground focus-visible:outline-2 focus-visible:outline-secondary sm:px-8 sm:py-10"
          >
            <p className="letter-line text-base font-bold text-primary sm:text-lg" style={{ animationDelay: '1.6s' }}>
              {lines[0]}
            </p>
            <div className="mt-3 flex flex-col gap-2">
              {lines.slice(1).map((line, i) => (
                <p
                  key={i}
                  className="letter-line indent-6 text-[13px] leading-relaxed text-pretty sm:text-sm sm:leading-loose"
                  style={{ animationDelay: `${1.9 + i * 0.3}s` }}
                >
                  {line}
                </p>
              ))}
            </div>
            <div
              className="letter-line mt-5 flex flex-col items-end gap-1 text-sm"
              style={{ animationDelay: `${2.0 + lines.length * 0.3}s` }}
            >
              <p className="italic">{LETTER.closing}</p>
              <p className="text-lg font-bold text-secondary">{LETTER.signature}</p>
            </div>
            <figure
              className="letter-photo mx-auto mt-6 w-4/5 max-w-64 shrink-0 bg-card p-2 pb-3"
              style={{ animationDelay: `${2.3 + lines.length * 0.3}s` }}
            >
              <Image
                src="/images/us.jpg"
                alt="Yuk 和楊韻琪在海邊夕陽下的自拍合照"
                width={1600}
                height={900}
                sizes="256px"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="mt-2 text-center text-xs text-muted-foreground">Yuk & 羊子</figcaption>
            </figure>
          </article>
        </div>
      </div>

      <button
        type="button"
        onClick={onBack}
        className="back-button fixed top-4 left-4 z-10 flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-bold text-secondary-foreground shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        回到聖誕樹
      </button>
    </main>
  )
}
