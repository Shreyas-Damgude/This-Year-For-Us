import { useState } from 'react'
import { Heart, RotateCcw, ArrowLeft } from 'lucide-react'
import { CinematicRecap } from '../components/finale/CinematicRecap'
import { GiftBox } from '../components/finale/GiftBox'
import { messages } from '../data/messages'
import { memories } from '../data/memories'
import { getRecapPhotos } from '../utils/memories'

interface FinaleSceneProps {
  onRelive: () => void
  onBackToMemories: () => void
}

export function FinaleScene({ onRelive, onBackToMemories }: FinaleSceneProps) {
  const [stage, setStage] = useState<'recap' | 'gift' | 'letter' | 'promise'>('recap')
  const [promiseVisible, setPromiseVisible] = useState(false)
  const photos = getRecapPhotos(memories)

  if (stage === 'recap') {
    return <CinematicRecap photos={photos} onComplete={() => setStage('gift')} />
  }
  if (stage === 'gift') {
    return (
      <section className="scene finale-scene">
        <GiftBox onOpen={() => setStage('letter')} />
      </section>
    )
  }

  if (stage === 'letter') {
    return (
      <section className="scene finale-scene">
        <article className="final-letter paper-letter">
          <span className="letter-flower" aria-hidden="true">❀</span>
          <h1>{messages.finalLetterHeading}</h1>
          <div className="letter-copy">
            {messages.finalLetter.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <button className="button primary" type="button" onClick={() => setStage('promise')}>One Promise for 2027 ❤️</button>
        </article>
      </section>
    )
  }

  return (
    <section className="scene finale-scene closing-scene">
      <div className="closing-stars" aria-hidden="true">✦ · · ✦ · ✦</div>
      <h1>2026 was beautiful.</h1>
      <p className="closing-lead">But our story is far from over.</p>
      {!promiseVisible ? (
        <button className="promise-seal" type="button" onClick={() => setPromiseVisible(true)} aria-expanded={promiseVisible}>
          <span>One Promise for 2027 ❤️</span>
        </button>
      ) : (
        <article className="promise-card" aria-live="polite">
          <Heart size={22} fill="currentColor" />
          <p>{messages.promise}</p>
        </article>
      )}
      {promiseVisible && (
        <div className="closing-copy">
          <p className="forever">Forever yours... ❤️</p>
          <p>To be continued in 2027.</p>
          <div className="closing-actions">
            <button className="button secondary" type="button" onClick={onRelive}><RotateCcw size={18} /> Relive Our Story</button>
            <button className="button primary" type="button" onClick={onBackToMemories}><ArrowLeft size={18} /> Back to Our Memories</button>
          </div>
        </div>
      )}
    </section>
  )
}
