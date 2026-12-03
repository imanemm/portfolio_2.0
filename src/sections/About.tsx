import { useLocalize } from '../hooks/useLocalize'
import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading'
import { credits } from '../content/credits'

function About() {
  const localize = useLocalize()
  const { t } = useTranslation()

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="w-full border-2 border-[#1C1A17] bg-navy px-8 py-24"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-12 lg:flex-row lg:items-start">
        <div className="min-w-0 flex-[1.4]">
          <SectionHeading id="about" tone="onColor" color="cream" />
          <div className="space-y-4 text-lg leading-relaxed text-[#FAE3AC]">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
            <p>{t('about.p3')}</p>
            <p>{t('about.p4')}</p>
          </div>
        </div>

        <div className="min-w-0 flex-1 border-[3px] border-[#FAE3AC] p-6">
          <h3 className="mb-4 font-display text-2xl text-[#FAE3AC]">{t('about.credits')}</h3>
          <dl>
            {credits.map(({ label, value }) => (
              <div
                key={label.en}
                className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-dashed border-[#FAE3AC]/50 py-3 last:border-b-0"
              >
                <dt className="w-36 shrink-0 font-mono text-sm tracking-wide text-red-light uppercase">
                  {localize(label)}
                </dt>
                <dd className="min-w-0 flex-1 font-bold text-[#FAE3AC]">{localize(value)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export default About
