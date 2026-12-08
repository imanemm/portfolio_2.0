import { useLocalize } from '../hooks/useLocalize'
import { useTranslation } from 'react-i18next'
import SectionHeading from '../components/SectionHeading'
import { tourDates } from '../content/tour'

function Tour() {
  const localize = useLocalize()
  const { t } = useTranslation()

  return (
    <section
      id="tour"
      aria-labelledby="tour-title"
      className="border-2 border-[#1C1A17] px-8 py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading id="tour" color="red" />
          <p className="-mt-8 mb-10 font-mono font-bold tracking-wider text-muted uppercase">
            {t('tour.p1')}
          </p>
        </div>

        <div className="border-4 border-ink bg-surface">
          {tourDates.map(({ id, dates, venue, role, city, shortNote, current }) => (
            <div
              key={id}
              className="relative flex flex-wrap justify-between gap-4 border-b-2 border-ink px-6 py-8 last:border-b-0 md:flex-nowrap"
            >
              <p className="w-full font-mono text-base font-bold text-red uppercase md:w-48 md:shrink-0">
                {localize(dates)}
              </p>

              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <h3 className="font-display text-2xl text-ink">{localize(venue)}</h3>
                <p className="font-mono text-base font-bold text-ink">
                  {role ? localize(role) : null}
                </p>
                <p className="text-muted">{localize(shortNote)}</p>

                {current && (
                  <span className="mt-2 w-max rotate-6 border-[3px] border-ink bg-red-block px-3 py-1 font-mono text-xs font-bold tracking-widest text-[#FAE3AC] uppercase">
                    {t('tour.nowTouring')}
                  </span>
                )}
              </div>

              <p className="w-full font-mono text-base text-muted uppercase md:w-32 md:shrink-0 md:text-end">
                {city}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Tour
