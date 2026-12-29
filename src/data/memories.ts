import type { MonthMemory } from '../types'

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
] as const

const seasons = [
  'winter', 'blush', 'floral', 'blossoms', 'sunshine', 'rain',
  'monsoon', 'sunflower', 'autumn', 'candlelight', 'golden', 'festive',
] as const

export const memories: MonthMemory[] = monthNames.map((name, index) => ({
  month: index + 1,
  name,
  chapterTitle:
    [
      'The year began with us',
      'Love in the little moments',
      'A season of blooming',
      'Days we will remember',
      'Warmth, laughter, and light',
      'Our quiet kind of magic',
      'Chasing monsoon skies',
      'Golden days together',
      'Turning a new page',
      'A little glow in the evening',
      'Grateful for every memory',
      'The best chapter yet',
    ][index],
  season: seasons[index],
  photos: [],
}))
