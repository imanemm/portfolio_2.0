import { useTranslation } from 'react-i18next'
import Logo from './Logo'
import { sections } from '../content/sections'
import { useTheme } from '../hooks/useTheme'

function Header() {
  const { t, i18n } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const isFrench = i18n.language === 'fr'

  const toggleLanguage = () => {
    if (isFrench) {
      i18n.changeLanguage('en')
    } else {
      i18n.changeLanguage('fr')
    }
  }

  const navButtons =
    'inline-flex min-h-11 items-center border-2 border-ink px-4 py-2 font-bold rounded-3xl text-sm hover:opacity-80'

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-bg">
      <div className="mx-auto flex max-w-dvw flex-wrap items-center justify-between gap-4 px-16 py-4">
        <Logo />

        <nav aria-label="Sections">
          <ul className="flex flex-wrap gap-x-5 font-mono text-sm tracking-wider uppercase">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex min-h-11 items-center hover:text-red"
                >
                  {t(section.labelKey)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-wrap gap-4">
          <button type="button" onClick={toggleLanguage} className={navButtons}>
            {isFrench ? t('toggles.toEnglish') : t('toggles.toFrench')}
          </button>
          <button
            type="button"
            aria-pressed={theme === 'dark'}
            onClick={toggleTheme}
            className={`${navButtons} bg-ink text-bg`}
          >
            {theme === 'dark' ? t('toggles.toDay') : t('toggles.toNight')}
          </button>
          <a
            href=""
            target="_blank"
            rel="noopener noreferrer"
            className={`${navButtons} bg-sky text-navy`}
          >
            <span>{t('toggles.resume')}</span>
          </a>
        </div>
      </div>
    </header>
  )
}

export default Header
