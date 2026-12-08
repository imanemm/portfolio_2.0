import { sections } from '../content/sections'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export default function Tracklist() {
  const { t } = useTranslation()
  const [playing, setPlaying] = useState<string | null>(null)

  return (
    <div className="flex h-full w-full flex-col justify-between gap-4 border-2 border-ink bg-surface px-4 py-4 md:w-lg lg:w-sm xl:w-lg">
      <div className="flex flex-col">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-2">
          <h3 className="font-display text-lg text-ink md:text-lg lg:text-xl xl:text-2xl">
            {t('hero.tracklist')}
          </h3>
          <p className="font-mono text-xs tracking-wider text-ink md:text-sm lg:text-sm">
            {t('hero.tracklistSubtitle')}
          </p>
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
              <span className="font-mono text-sm font-bold text-red lg:text-sm xl:text-lg">
                {section.track}
              </span>
              <span className="text:xs flex-1 font-sans text-ink md:text-sm lg:text-lg xl:text-lg">
                {t(section.labelKey)}
              </span>
              {isPlaying && (
                <span className="font-mono text-muted uppercase lg:text-sm">
                  {t('hero.playing')}
                </span>
              )}
            </a>
          )
        })}
      </div>
    </div>
  )
}
