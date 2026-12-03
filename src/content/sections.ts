export type Section = {
  id: string
  labelKey: string
  track: string
}

export const sections: Section[] = [
  { id: 'about', labelKey: 'nav.about', track: 'A1' },
  { id: 'tour', labelKey: 'nav.tour', track: 'A2' },
  { id: 'crate', labelKey: 'nav.crate', track: 'A3' },
  { id: 'acts', labelKey: 'nav.acts', track: 'B1' },
  { id: 'book', labelKey: 'nav.book', track: 'B2' },
]
