import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { MemoryPhoto } from '../../types'

interface LightboxProps {
  photos: MemoryPhoto[]
  index: number
  onIndexChange: (index: number) => void
  onClose: () => void
}

export function Lightbox({ photos, index, onIndexChange, onClose }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onIndexChange((index - 1 + photos.length) % photos.length)
      if (event.key === 'ArrowRight') onIndexChange((index + 1) % photos.length)
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [index, onClose, onIndexChange, photos.length])

  const photo = photos[index]
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <button ref={closeRef} className="icon-button lightbox-close" type="button" onClick={onClose} aria-label="Close photo viewer">
        <X />
      </button>
      <button className="icon-button lightbox-prev" type="button" onClick={() => onIndexChange((index - 1 + photos.length) % photos.length)} aria-label="Previous photo">
        <ChevronLeft />
      </button>
      <figure>
        <img src={photo.src} alt={photo.alt} />
        {photo.caption && <figcaption>{photo.caption}</figcaption>}
      </figure>
      <button className="icon-button lightbox-next" type="button" onClick={() => onIndexChange((index + 1) % photos.length)} aria-label="Next photo">
        <ChevronRight />
      </button>
    </div>
  )
}
