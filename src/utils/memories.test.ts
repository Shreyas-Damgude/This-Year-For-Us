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
    expect(getRecapPhotos(memories)).toEqual([])
  })

  it('selects configured photos chronologically', () => {
    const withPhotos = memories.map((month, index) => index === 1 || index === 11
      ? { ...month, photos: [{ id: String(index), src: `/photo-${index}.jpg`, alt: `Photo ${index}` }] }
      : month)
    expect(getRecapPhotos(withPhotos).map((photo) => photo.id)).toEqual(['1', '11'])
  })
})
