import type { MemoryPhoto, MonthMemory } from '../types'

export function validateMemories(months: MonthMemory[]): string[] {
  const errors: string[] = []
  if (months.length !== 12) errors.push('Exactly twelve month entries are required.')
  months.forEach((month, index) => {
    if (month.month !== index + 1) errors.push(`Month ${index + 1} is out of chronological order.`)
  })
  return errors
}

export function getChronologicalMonths(months: MonthMemory[]): MonthMemory[] {
  return [...months].sort((a, b) => a.month - b.month)
}

export function getRecapPhotos(months: MonthMemory[], limit = 24): MemoryPhoto[] {
  return getChronologicalMonths(months)
    .flatMap((month) => month.photos)
    .filter((photo) => photo.src.trim().length > 0)
    .slice(0, limit)
}
