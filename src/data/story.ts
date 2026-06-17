export interface TimelineEntry {
  year: string
  title: string
  text: string
  imagePlaceholder?: string
}

export interface TeamMember {
  name: string
  role: string
  description: string
  imagePlaceholder: string
}

export const timeline: TimelineEntry[] = [
  {
    year: '1993',
    title: 'Die Anfänge',
    text: 'Es begann mit einer Idee und einem Ort. Mitten im Wedding, mitten im Kiez öffnete das Sterlitz zum ersten Mal seine Türen. Was es von Anfang an besonders machte, war kein Konzept – sondern ein Gefühl.',
    imagePlaceholder: 'Foto: Sterlitz 1993',
  },
  {
    year: 'Die frühen Jahre',
    title: 'Ein Ort wird Kiezgeschichte',
    text: 'Manche Bars kommen und gehen. Das Sterlitz blieb. Stammgäste, die immer wiederkamen. Neue Gesichter, die schnell zu Stammgästen wurden. Eine Bar, die mit dem Kiez gelebt hat – und die der Kiez nicht missen wollte.',
    imagePlaceholder: 'Foto: Sterlitz in den frühen Jahren',
  },
  {
    year: 'Der Generationenwechsel',
    title: 'Vom Vater an Cem & Can',
    text: 'Was der Vater aufgebaut hat, ist mehr als ein Betrieb – es ist ein Teil der Familie. Als Cem und Can das Sterlitz übernahmen, war das keine geschäftliche Entscheidung, sondern eine persönliche. Diese Geschichte wird hier noch in ihren eigenen Worten erzählt.',
    imagePlaceholder: 'Foto: Übergabe & Familie',
  },
  {
    year: 'Heute',
    title: 'Eine neue Ära',
    text: 'Cem und Can stehen täglich selbst hinter der Theke. Die Bar wurde modernisiert – neuer Boden, salbeigrüne Wände, eine schwarze Theke als Herzstück. Vieles hat sich verändert. Das Wesentliche ist geblieben.',
    imagePlaceholder: 'Foto: Sterlitz heute',
  },
]

export const team: TeamMember[] = [
  {
    name: 'Cem',
    role: 'Inhaber & Gastgeber',
    description:
      'Cem ist das Gesicht hinter der Theke, das viele Stammgäste als erstes kennenlernen. Hier erzählt er später selbst, was ihn antreibt – in seinen eigenen Worten.',
    imagePlaceholder: 'Porträt Cem',
  },
  {
    name: 'Can',
    role: 'Inhaber & Gastgeber',
    description:
      'Can bringt Energie in den Raum, die man spürt. Hier erzählt er selbst, was das Sterlitz für ihn bedeutet – und warum er täglich da ist.',
    imagePlaceholder: 'Porträt Can',
  },
]
