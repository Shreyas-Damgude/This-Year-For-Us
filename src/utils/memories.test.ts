import { describe, expect, it } from 'vitest'
import { getChronologicalMonths, getRecapPhotos, validateMemories } from './memories'
import { memories } from '../data/memories'

describe('memory content', () => {
  it('provides twelve chronological months', () => {
    expect(memories).toHaveLength(12)
    expect(validateMemories(memories)).toEqual([])
    expect(getChronologicalMonths([...memories].reverse()).map((month) => month.month)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])
  })

  it('returns no recap photos for empty months', () => {
    const emptyMonths = memories.map((month) => ({ ...month, photos: [] }))
    expect(getRecapPhotos(emptyMonths)).toEqual([])
  })

  it('selects configured photos chronologically', () => {
    const withPhotos = memories.map((month, index) => ({
      ...month,
      photos: index === 1 || index === 11
        ? [{ id: String(index), src: `/photo-${index}.jpg`, alt: `Photo ${index}` }]
        : [],
    }))
    expect(getRecapPhotos(withPhotos).map((photo) => photo.id)).toEqual(['1', '11'])
  })
})
