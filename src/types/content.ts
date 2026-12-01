export type Lang = 'en' | 'fr'

export type BilingualText = {
  en: string
  fr: string
}

export type Link = {
  label: BilingualText
  url: string
}

export type TourDate = {
    dates: BilingualText
    venue: BilingualText
    role: BilingualText
    city: string
    shortNote: BilingualText
    current: boolean
}

export type Act = {
    name: BilingualText
    role: BilingualText
    when: BilingualText
    note: BilingualText
    styleChoice: 'red' | 'cream' | 'navy'
}

export type Credit = {
    label: BilingualText
    value: BilingualText
}

export type Project = {
    id: string                  
    title: BilingualText
    genre: BilingualText
    status: BilingualText
    description: BilingualText
    stack: string[]             
    links: Link[]               
    sleeveArt: 'circles' | 'burst' | 'stripes' | 'soon'
}
