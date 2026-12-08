import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading'
import RecordSleeve from '../components/RecordSleeve'
import { useLocalize } from '../hooks/useLocalize'
import { projects } from '../content/projects'

function Crate() {
  const localize = useLocalize()
  const { t } = useTranslation()
  const [selectedId, setSelectedId] = useState(projects[0].id)
  const selected = projects.find((p) => p.id === selectedId) ?? projects[0]

  return (
    <section
      id="crate"
      aria-labelledby="crate-title"
      className="border-y-4 border-ink bg-red-block px-8 py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading id="crate" tone="onColor" color="navy" />
        <p className="-mt-6 font-mono font-bold tracking-wider text-[#FAE3AC] uppercase">
          {t('crate.subtitle')}
        </p>

        <div className="mt-10 flex flex-wrap justify-around gap-6 border-[3px] border-[#FAE3AC] bg-[#1C1A17] p-6">
          {projects.map((project) => (
            <RecordSleeve
              key={project.id}
              project={project}
              selected={project.id === selectedId}
              onSelect={() => setSelectedId(project.id)}
            />
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-10 border-4 border-ink bg-surface p-8 text-ink shadow-[10px_10px_0_var(--color-navy)] md:flex-row md:items-center xl:gap-40">
          <div inert className="w-48 shrink-0 lg:w-64">
            <RecordSleeve
              key={selected.id}
              project={selected}
              selected={false}
              onSelect={() => {}}
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-navy px-3 py-1 font-mono text-xs font-bold tracking-wide text-[#FAE3AC] uppercase">
                {localize(selected.genre)}
              </span>
              <span className="font-mono text-sm text-muted">{localize(selected.status)}</span>
            </div>

            <h3 className="font-display text-3xl">{localize(selected.title)}</h3>
            <p className="text-muted">{localize(selected.description)}</p>

            {selected.stack.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {selected.stack.map((tech) => (
                  <li key={tech} className="border-2 border-ink px-3 py-1 font-mono text-sm">
                    {tech}
                  </li>
                ))}
              </ul>
            )}

            {selected.links.length > 0 && (
              <div className="flex flex-wrap gap-4">
                {selected.links.map((link) => (
                  <a
                    key={`${link.url}-${link.label.en}`}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center gap-2 border-4 border-ink px-6 py-3 font-display shadow-[6px_6px_0_var(--color-ink)] transition-opacity hover:opacity-80"
                  >
                    {localize(link.label)}
                    <span className="sr-only"> {t('newTab')}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Crate
