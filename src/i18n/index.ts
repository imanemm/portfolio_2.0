import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './en.json'
import fr from './fr.json'

const STORAGE_KEY = 'lang'
type Language = 'en' | 'fr'

function getInitialLang(): Language {
  const savedLang = localStorage.getItem(STORAGE_KEY)
  if (savedLang === 'en' || savedLang === 'fr') {
    return savedLang
  }
  if (navigator.language.startsWith('fr')) {
    return 'fr'
  } else {
    return 'en'
  }
}

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, fr: { translation: fr } },
  lng: getInitialLang(),
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

document.documentElement.lang = i18n.language

i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng
  localStorage.setItem(STORAGE_KEY, lng)
})

export default i18n
