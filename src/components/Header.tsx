import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Logo from './Logo'
import { sections } from '../content/sections'
import { useTheme } from '../hooks/useTheme'

function Header() {
  const { t, i18n } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const isFrench = i18n.language === 'fr'

  const toggleLanguage = () => {
    if (isFrench) {
      i18n.changeLanguage('en')
    } else {
      i18n.changeLanguage('fr')
    }
  }

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const navButtons =
    'inline-flex min-h-11 items-center border-2 border-ink px-4 py-2 font-bold rounded-3xl text-sm hover:opacity-80'

  return (
  <header className="sticky top-0 z-50 border-b-2 border-ink bg-bg">
    <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 md:px-16">
      <Logo />

      <button
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-expanded={menuOpen}
        aria-controls="site-menu"
        aria-label={menuOpen ? t('menu.close') : t('menu.open')}
        className="flex size-11 flex-col items-center justify-center gap-1.5 md:hidden"
      >
        <span className={`h-[3px] w-6 bg-ink transition-transform ${menuOpen ? 'translate-y-[9px] rotate-45' : ''}`} />
        <span className={`h-[3px] w-6 bg-ink transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
        <span className={`h-[3px] w-6 bg-ink transition-transform ${menuOpen ? '-translate-y-[9px] -rotate-45' : ''}`} />
      </button>

      <div
        id="site-menu"
        className={`${menuOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-6 border-b-2 border-ink bg-bg px-6 py-6 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:p-0`}
      >
        <nav aria-label="Sections">
          <ul className="flex flex-col gap-1 font-mono text-sm tracking-wider uppercase md:flex-row md:gap-5">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-11 items-center transition-colors hover:text-red"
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
        </div>
      </div>
    </div>
  </header>
)}

export default Header