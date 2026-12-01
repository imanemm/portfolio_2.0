import { sections } from '../content/sections'
import { useTranslation } from 'react-i18next'

type SectionHeadingProps = {
  id: string
  subtitle?: string
  tone?: 'default' | 'onColor'
}

function SectionHeading({ id, subtitle, tone = 'default' }: SectionHeadingProps) {
  const { t } = useTranslation()
  const section = sections.find((section) => section.id === id)
  if (!section) {
    return null
  }

  const onColor = tone === 'onColor'

  return (
    <div className="mb-10">
      <p className={`font-mono text-sm tracking-normal ${onColor ? '[#FAE3AC]' : 'text-red'}`}>
        {section.track}
      </p>
      <h2
        id={`${id}-title`}
        className={`text-[clamp(40px, 5vw, 68px)] leanning-none mt-1.5 font-display ${
          onColor
            ? 'text-[#FAE3AC] [text-shadow:4px_4px_0_var(--color-red-block)]'
            : 'text-red [text-shadow:4px_4px_0_var(--color-navy)] dark:[text-shadow:4px_4px_0_var(--color-red-block)]'
        }`}
      >
        {t(section.labelKey)}
      </h2>
      {subtitle && (
        <p
          className={`mt-2 font-mono text-sm tracking-wider uppercase ${onColor ? 'text-[#FAE3AC]' : 'text-muted'}`}
        >
          {t(subtitle)}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
