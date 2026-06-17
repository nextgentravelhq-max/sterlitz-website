export interface Review {
  id: string
  author: string
  rating: number
  text: string
  date?: string
  featured?: boolean // true = auf der Startseite anzeigen
}

export const reviewSummary = {
  averageRating: 4.4,
  totalCount: 117,
  platform: 'Google',
  profileUrl: 'https://maps.google.com', // Google Bewertungs-URL hier eintragen
}

export const reviews: Review[] = [
  {
    id: 'r1',
    author: 'Kiez-Stammgast',
    rating: 5,
    text: 'Wunderbarer Ort zum Wohlfühlen. Man kommt als Gast und geht als Freund.',
    featured: true,
  },
  {
    id: 'r2',
    author: 'Berliner Nacht',
    rating: 5,
    text: 'Elegantes, schickes Ambiente ohne übertrieben zu wirken. Genau das, was Wedding braucht.',
    featured: true,
  },
  {
    id: 'r3',
    author: 'Seestraßen-Fan',
    rating: 5,
    text: 'Unsere Stammbar im Wedding. Seit Jahren. Und das wird noch lange so bleiben.',
    featured: true,
  },
  {
    id: 'r4',
    author: 'Familie & Freunde',
    rating: 5,
    text: 'Herzliche Gastgeber und familiäre Atmosphäre. Cem und Can machen das einfach richtig.',
    featured: false,
  },
  {
    id: 'r5',
    author: 'Spieleabend',
    rating: 5,
    text: 'Billard, Dart und gute Drinks – was will man mehr? Perfekter Abend unter Freunden.',
    featured: false,
  },
  {
    id: 'r6',
    author: 'Kulinarisch überzeugt',
    rating: 4,
    text: 'Sehr gutes Essen zu fairen Preisen. Der Flammkuchen war ein Highlight.',
    featured: false,
  },
]
