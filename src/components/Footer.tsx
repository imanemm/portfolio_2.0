import { useTranslation } from 'react-i18next'

function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#FAE3AC] border-dotted bg-navy px-16 py-2 text-sm text-muted">
      <p className="font-mono text-sm text-[#FAE3AC]">
        {t('footer.copyright')}
      </p>
      <p className="font-mono text-sm text-[#FAE3AC]">
        {t('footer.stack')}
      </p>
    </footer>
  )
}

export default Footer
