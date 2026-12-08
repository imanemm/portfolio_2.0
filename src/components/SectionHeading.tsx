import { sections } from '../content/sections'
import { useTranslation } from 'react-i18next'

const titleColors = {
  red: 'text-red [text-shadow:4px_4px_0_var(--color-navy)] dark:[text-shadow:4px_4px_0_var(--color-red-block)]',
  ink: 'text-ink [text-shadow:4px_4px_0_var(--color-red-block)]',
  navy: 'text-navy [text-shadow:4px_4px_0_#FAE3AC]',
  sky: 'text-sky [text-shadow:4px_4px_0_#FAE3AC]',
  cream: 'text-[#FAE3AC] [text-shadow:4px_4px_0_var(--color-red-block)]',
}

type SectionHeadingProps = {
  id: string
  tone?: 'default' | 'onColor'
  color?: keyof typeof titleColors
}

function SectionHeading({ id, tone = 'default', color }: SectionHeadingProps) {
  const { t } = useTranslation()
  const section = sections.find((section) => section.id === id)
  if (!section) {
    return null
  }

  const onColor = tone === 'onColor'
  const titleColor = color ?? (onColor ? 'cream' : 'red')

  return (
    <div className="mb-10">
      <p
        className={`font-mono text-sm tracking-normal xl:text-lg ${onColor ? 'text-[#FAE3AC]' : 'text-red'}`}
      >
        {section.track}
      </p>
      <h2
        id={`${id}-title`}
        className={`mt-1.5 font-display text-[clamp(24px,10vw,36px)] leading-none md:text-[clamp(36px,10vw,48px)] xl:text-[clamp(64px,10vw,68px)] ${titleColors[titleColor]}`}
      >
        {t(section.labelKey)}
      </h2>
    </div>
  )
}

export default SectionHeading
