export interface MemoryPhoto {
  id: string
  src: string
  alt: string
  caption?: string
  date?: string
}

export interface MonthMemory {
  month: number
  name: string
  chapterTitle: string
  introduction?: string
  season: string
  photos: MemoryPhoto[]
}

export type Scene = 'invitation' | 'journey' | 'chapters' | 'finale'
