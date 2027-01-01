import { useEffect, useState } from 'react'
import { Chapter } from '../components/memories/Chapter'
import { memories } from '../data/memories'
import { getChronologicalMonths } from '../utils/memories'

interface ChaptersSceneProps {
  initialIndex: number
  onFinale: () => void
  onBackToInvitation: () => void
}

export function ChaptersScene({ initialIndex, onFinale, onBackToInvitation }: ChaptersSceneProps) {
  const [index, setIndex] = useState(initialIndex)
  const months = getChronologicalMonths(memories)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [index])

  const previous = () => setIndex((current) => (current - 1 + months.length) % months.length)
  const next = () => {
    if (index === months.length - 1) onFinale()
    else setIndex((current) => current + 1)
  }

  return (
    <section className="scene chapters-scene">
      <Chapter
        month={months[index]}
        onPrevious={previous}
        onNext={next}
        isLast={index === months.length - 1}
        onBackToInvitation={onBackToInvitation}
      />
    </section>
  )
}
