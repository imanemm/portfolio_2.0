import Logo from './Logo'
import { sections } from '../content/sections'

function Header() {
  return (
    <header className='sticky top-0 z-50 border-b-2 border-ink bg-bg'>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-8 py-4">
            <Logo />

            <nav aria-label='Sections'>
                <ul className='flex flex-wrap gap-x-5 text-sm font-mono uppercase tracking-wider'>
                    {sections.map((section) => (
                        <li key={section.id}>
                            <a href={`#${section.id}`} className='inline-flex min-h-11 items-center hover:text-red'>
                                {section.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

            <div>
                {/* EN/FR + Night toggles */}
            </div>
        </div>
    </header>
  )
}

export default Header
