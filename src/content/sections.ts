export type Section = {
    id: string
    label: string
    track: string
}

export const sections: Section[] = [
    { id: 'about', label: 'Liner notes', track: 'A1' },
    { id: 'tour', label: 'Tour dates', track: 'A2' },
    { id: 'crate', label: 'The crate', track: 'A3' },
    { id: 'acts', label: 'Opening acts', track: 'B1' },
    { id: 'book', label: 'Book me', track: 'B2' },
]