import type { TourDate } from '../types/content'

export const tourDates: TourDate[] = [
  {
    id: 'uottawa-it-2026',
    dates: {
      en: 'Sept 2026 - now',
      fr: 'Sept 2026 - présent',
    },
    venue: {
      en: 'University of Ottawa',
      fr: 'Université d’Ottawa',
    },
    role: {
      en: 'It Support Analyst ~ Part-time',
      fr: 'Analyste en support TI ~ Temps partiel',
    },
    city: 'Ottawa, ON',
    shortNote: {
      en: 'Back for an encore after my 2025 co-op and part-time term, supporting staff.',
      fr: 'De retour après mon stage et mon emploi à temps partiel en 2025, au service du personnel.',
    },
    current: true,
  },
  {
    id: 'psc-2026',
    dates: {
      en: 'Jan 2026 - Apr 2026',
      fr: 'Jan 2026 - Avril 2026',
    },
    venue: {
      en: 'Public Service Commission of Canada',
      fr: 'Commission de la fonction publique du Canada',
    },
    role: {
      en: 'Software Developer ~ Co-op',
      fr: 'Développeuse de logiciels ~ Stage coop',
    },
    city: 'Gatineau, QC',
    shortNote: {
      en: 'Modernized a legacy app with Java, Spring Boot, React and SQL, gathering requirements with client along the way.',
      fr: 'Modernisation d’une application existante avec Java, Spring Boot, React et SQL, avec collecte des besoins auprès du client.',
    },
    current: false,
  },
  {
    id: 'uottawa-it-2025',
    dates: {
      en: 'May 2025 - Dec 2025',
      fr: 'Mai 2025 - Déc 2025',
    },
    venue: {
      en: 'University of Ottawa',
      fr: 'Université d’Ottawa',
    },
    role: {
      en: 'It Support Analyst ~ Co-op & Part-time',
      fr: 'Analyste en support TI ~ Stage coop & Temps partiel',
    },
    city: 'Ottawa, ON',
    shortNote: {
      en: 'Eight months on the front lines of campus IT support.',
      fr: 'Huit mois en première ligne du soutien TI du campus.',
    },
    current: false,
  },
]
