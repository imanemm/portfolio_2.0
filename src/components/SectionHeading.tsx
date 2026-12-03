import { sections } from '../content/sections'
import { useTranslation } from 'react-i18next'

const titleColors = {
  red: 'text-red [text-shadow:4px_4px_0_var(--color-navy)] dark:[text-shadow:4px_4px_0_var(--color-red-block)]',
  ink: 'text-ink [text-shadow:4px_4px_0_var(--color-red-block)]',
  navy: 'text-navy [text-shadow:4px_4px_0_var(--color-red-block)] dark:text-sky',
  sky: 'text-sky [text-shadow:4px_4px_0_var(--color-red-block)]',
  cream: 'text-[#FAE3AC] [text-shadow:4px_4px_0_var(--color-red-block)]',
}

type SectionHeadingProps = {
  id: string
  subtitle?: string
  tone?: 'default' | 'onColor'
  color?: keyof typeof titleColors
}

function SectionHeading({ id, subtitle, tone = 'default', color }: SectionHeadingProps) {
  const { t } = useTranslation()
  const section = sections.find((section) => section.id === id)
  if (!section) {
    return null
  }

  const onColor = tone === 'onColor'
  const titleColor = color ?? (onColor ? 'cream' : 'red')

  return (
    <div className="mb-10">
      <p className={`font-mono text-lg tracking-normal ${onColor ? 'text-[#FAE3AC]' : 'text-red'}`}>
        {section.track}
      </p>
      <h2
        id={`${id}-title`}
        className={`mt-1.5 font-display text-[clamp(64px,10vw,68px)] leading-none ${titleColors[titleColor]}`}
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
