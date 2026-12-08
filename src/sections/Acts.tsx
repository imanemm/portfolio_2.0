import SectionHeading from '../components/SectionHeading'
import { useTranslation } from 'react-i18next'
import { acts } from '../content/acts'
import { useLocalize } from '../hooks/useLocalize'

const styleClasses: Record<'red' | 'navy' | 'cream', string> = {
  red: 'bg-red-block text-[#FAE3AC] -rotate-2',
  navy: 'bg-navy text-[#FAE3AC] -rotate-2',
  cream: 'bg-[#fff3d6] text-[#1C1A17] rotate-2',
}

function Acts() {
  const localize = useLocalize()
  const { t } = useTranslation()

  return (
    <section id="acts" className="flex flex-col border-2 border-[#1C1A17] bg-sky px-8 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading id="acts" />
        <h3 className="-mt-6 font-mono text-lg tracking-wider text-navy uppercase">
          {t('acts.subtitle')}
        </h3>
        <div className="mt-10 flex w-full flex-col flex-wrap justify-center gap-2 lg:flex-row">
          {acts.map(({ id, name, role, when, note, styleChoice }) => (
            <div
              key={id}
              className={`mx-auto my-4 flex w-full flex-col gap-4 border-6 border-ink px-4 py-4 shadow-[6px_6px_0_var(--color-ink)] lg:w-1/4 ${styleClasses[styleChoice ?? 'cream']}`}
            >
              <span className="relative -top-10 left-1/4 h-10 w-30 -rotate-6 items-center justify-center border border-[#1C1A17] bg-yellow-200 opacity-50"></span>
              <p className="font-mono text-sm uppercase">{localize(when)}</p>
              <h3 className="font-display text-2xl">{localize(name)}</h3>
              <p className="text-smuppercase font-mono">{localize(role)}</p>
              <p className="font-sans">{localize(note)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Acts
