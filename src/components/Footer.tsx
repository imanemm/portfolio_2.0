import { useTranslation } from 'react-i18next'

function Footer() {
  const { t } = useTranslation()

  return (
  <footer className="border-t-2 border-dashed border-[#FAE3AC]/40 bg-navy px-8 py-6">
    <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 text-center font-mono text-xs text-[#FAE3AC] sm:flex-row sm:justify-between sm:text-left lg:text-sm">
      <p>{t('footer.copyright', { year: new Date().getFullYear() })}</p>
      <p>{t('footer.stack')}</p>
    </div>
  </footer>
)
}

export default Footer
