export interface Event {
  id: string
  title: string
  date: string
  description: string
  tag?: string
}

/**
 * Wenn dieses Array leer ist, wird automatisch der Hinweis
 * „Neue Veranstaltungen sind bereits in Planung." angezeigt.
 */
export const events: Event[] = []

// Beispiel-Event (auskommentiert – zum Aktivieren einkommentieren):
// export const events: Event[] = [
//   {
//     id: 'e1',
//     title: 'Bundesliga-Abend',
//     date: '2024-09-14',
//     description: 'Live-Übertragung der Bundesliga-Highlights. Kommt früh – die besten Plätze gehen schnell.',
//     tag: 'Sky & DAZN',
//   },
//   {
//     id: 'e2',
//     title: 'Billard-Turnier',
//     date: '2024-09-21',
//     description: 'Freundschaftliches Billard-Turnier im hinteren Bereich. Anmeldung direkt an der Theke.',
//     tag: 'Spiele',
//   },
// ]
