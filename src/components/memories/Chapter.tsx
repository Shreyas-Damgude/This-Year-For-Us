import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { MonthMemory } from '../../types'
import { messages } from '../../data/messages'
import { Lightbox } from './Lightbox'

interface ChapterProps {
  month: MonthMemory
  onPrevious: () => void
  onNext: () => void
  isLast: boolean
  onBackToInvitation: () => void
}

export function Chapter({ month, onPrevious, onNext, isLast, onBackToInvitation }: ChapterProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  return (
    <article className={`chapter season-${month.season}`} aria-labelledby={`month-${month.month}`}>
      <header className="chapter-header">
        <button className="text-button" type="button" onClick={onBackToInvitation}>Back to the invitation</button>
        <p className="chapter-count">Chapter {String(month.month).padStart(2, '0')} · 2026</p>
        <h1 id={`month-${month.month}`}>{month.name}</h1>
        <h2>{month.chapterTitle}</h2>
        {month.introduction && <p className="chapter-introduction">{month.introduction}</p>}
      </header>
      {month.photos.length === 0 ? (
        <div className="empty-month" role="status">
          <span aria-hidden="true">♡</span>
          <p>{messages.emptyMonth}</p>
        </div>
      ) : (
        <div className="polaroid-grid">
          {month.photos.map((photo, index) => (
            <button
              className={`polaroid polaroid-${(index % 4) + 1}`}
              type="button"
              key={photo.id}
              onClick={() => setLightboxIndex(index)}
              aria-label={`Open photo: ${photo.alt}`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              {photo.caption && <span>{photo.caption}</span>}
            </button>
          ))}
        </div>
      )}
      <nav className="chapter-nav" aria-label="Chapter navigation">
        <button className="button secondary" type="button" onClick={onPrevious}>
          <ArrowLeft size={18} /> Previous
        </button>
        <button className="button primary" type="button" onClick={onNext}>
          {isLast ? 'One Last Surprise ❤️' : 'Next'} {!isLast && <ArrowRight size={18} />}
        </button>
      </nav>
      {lightboxIndex !== null && (
        <Lightbox
          photos={month.photos}
          index={lightboxIndex}
          onIndexChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </article>
  )
}
