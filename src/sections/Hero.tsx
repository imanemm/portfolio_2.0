import { useTranslation } from 'react-i18next'
import Tracklist from '../components/Tracklist'

function Hero() {
  const { t } = useTranslation()

  return (
    <section
      id="top"
      className="flex min-h-[calc(100svh-var(--header-h))] flex-wrap justify-center gap-4 border-2 border-[#1C1A17] px-16 py-4"
    >
      <div className="mx-auto my-auto p-12 text-left lg:w-1/2 2xl:w-1/2">
        <span className="mb-4 flex w-max -rotate-6 flex-wrap border-[3px] border-ink bg-navy px-4 py-2 font-mono text-xs font-bold text-[#FAE3AC] uppercase">
          <span className="mr-2 inline-block h-4 w-4 rounded-full bg-red"></span>
          {t('hero.nowPlaying')}
        </span>
        <h1 className="mt-1.5 font-display text-[clamp(32px,15vw,48px)] leading-none text-red uppercase [text-shadow:6px_6px_0_var(--color-navy)] lg:text-[clamp(32px,5vw,58px)] xl:text-[clamp(84px,10vw,96px)] dark:[text-shadow:6px_6px_0_var(--color-red-block)]">
          {t('hero.title')}
        </h1>
        <h3 className="mt-2 font-mono text-sm font-bold tracking-wider text-ink uppercase lg:text-sm xl:text-lg">
          {t('hero.subtitle')}
        </h3>
        <p className="mt-6 font-sans leading-relaxed text-ink lg:text-sm xl:text-lg">
          {t('hero.p1')}
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <a
            href="#crate"
            className="inline-flex items-center gap-2 border-4 border-ink bg-red-block px-6 py-3 font-display text-xs text-[#FAE3AC] shadow-[6px_6px_0_var(--color-ink)] transition-colors hover:text-[#FAE3AC] hover:opacity-80 lg:text-sm xl:text-lg"
          >
            {t('hero.projects')}
          </a>
          <a
            href=""
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-4 border-ink bg-sky px-6 py-3 font-display text-xs text-[#1C1A17] shadow-[6px_6px_0_var(--color-ink)] transition-colors hover:opacity-80 lg:text-sm xl:text-lg"
          >
            {t('hero.resume')}
          </a>
          <a
            href="#book"
            className="inline-flex items-center gap-2 border-4 border-ink px-6 py-3 font-display text-xs text-ink transition-colors hover:bg-navy hover:text-[#FAE3AC] hover:opacity-80 lg:text-sm xl:text-lg"
          >
            {t('hero.book')}
          </a>
        </div>
      </div>
      <Tracklist />
    </section>
  )
}

export default Hero
