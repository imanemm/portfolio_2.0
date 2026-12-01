import { useTranslation } from 'react-i18next'
import type { Lang, BilingualText } from '../types/content'

export function useLocalize() {
    const { i18n } = useTranslation()
    const lang: Lang = i18n.resolvedLanguage === "fr" ? 'fr' : 'en'

    return (text: BilingualText) => text[lang]
}