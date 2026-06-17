export interface OpeningHoursEntry {
  day: string
  hours: string | null // null = geschlossen
  isToday?: boolean
}

export const openingHours: OpeningHoursEntry[] = [
  { day: 'Montag', hours: null },
  { day: 'Dienstag', hours: '15:00 – 03:00' },
  { day: 'Mittwoch', hours: '15:00 – 03:00' },
  { day: 'Donnerstag', hours: '15:00 – 03:00' },
  { day: 'Freitag', hours: '14:00 – 04:00' },
  { day: 'Samstag', hours: '14:00 – 04:00' },
  { day: 'Sonntag', hours: '14:00 – 04:00' },
]

/** Returns today's opening hours entry based on current date */
export function getTodayHours(): OpeningHoursEntry {
  const dayIndex = new Date().getDay() // 0=So, 1=Mo, ...
  const map: Record<number, number> = { 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 0: 6 }
  return openingHours[map[dayIndex]]
}
