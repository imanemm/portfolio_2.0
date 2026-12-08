import SectionHeading from '../components/SectionHeading'
import { useTranslation } from 'react-i18next'

function Book() {
  const { t } = useTranslation()
  return (
    <section
      id="book"
      className="flex flex-wrap justify-between border-t-2 border-[#1C1A17] bg-navy px-8 py-24"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col">
        <SectionHeading id="book" color="sky" />
        <p className="mt-2 font-sans text-lg text-[#FAE3AC]">{t('book.description')}</p>
        <div className="mt-4 flex flex-wrap justify-start gap-4 text-sm lg:text-lg font-bold">
          <a href="mailto:moussamimane@gmail.com" target="_blank" rel="noopener noreferrer">
            <span className="mt-4 flex items-center justify-center border-4 border-[#FAE3AC] bg-red-block px-8 py-4 text-[#FAE3AC] hover:opacity-80">
              {t('book.email')}
            </span>
          </a>
          <a href="" target="_blank" rel="noopener noreferrer">
            <span className="mt-4 flex items-center justify-center border-4 border-[#FAE3AC] bg-black px-8 py-4 text-[#FAE3AC] hover:opacity-80">
              {t('book.resume')}
            </span>
          </a>
          <a href="https://www.linkedin.com/in/imanemm/" target="_blank" rel="noopener noreferrer">
            <span className="mt-4 flex items-center justify-center border-4 border-[#FAE3AC] bg-sky px-8 py-4 text-navy hover:opacity-80">
              {t('book.linkedin')}
            </span>
          </a>
          <a href="https://github.com/imanemm" target="_blank" rel="noopener noreferrer">
            <span className="mt-4 flex items-center justify-center border-4 border-[#FAE3AC] px-8 py-4 text-[#FAE3AC] shadow-[6px_6px_0_#FAE3AC] hover:opacity-80">
              {t('book.github')}
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Book
