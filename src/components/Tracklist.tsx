import { sections } from '../content/sections'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export default function Tracklist() {
    const { t } = useTranslation()
    const [playing, setPlaying] = useState<string | null>(null)

  return (
    <div className="flex h-full w-lg flex-col justify-between gap-4 border-2 border-ink bg-surface px-4 py-4">
      <div className="flex flex-col">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-2">
          <h3 className="font-display text-2xl text-ink">{t('hero.tracklist')}</h3>
          <p className="font-mono text-sm tracking-wider text-ink">{t('hero.tracklistSubtitle')}</p>
        </div>
        {sections.map((section) => {
          const isPlaying = playing === section.id

          return (
            <a
              href={`#${section.id}`}
              key={section.id}
              onClick={() => setPlaying(section.id)}
              aria-current={isPlaying ? 'true' : undefined}
              className="flex items-end gap-4 border-b border-dashed border-ink py-4 pb-2 transition-opacity hover:opacity-80"
            >
              <span className="font-mono text-lg font-bold text-red">{section.track}</span>
              <span className="flex-1 font-sans text-lg text-ink">{t(section.labelKey)}</span>
              {isPlaying && (
                <span className="font-mono text-sm text-muted uppercase">{t('hero.playing')}</span>
              )}
            </a>
          )
        })}
      </div>
    </div>
  )
}
