import { useEffect, useState } from 'react'
import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react'
import type { MemoryPhoto } from '../../types'
import { siteConfig } from '../../data/siteConfig'

interface CinematicRecapProps {
  photos: MemoryPhoto[]
  onComplete: () => void
}

const lines = [
  'And just like that...',
  'Another year became a beautiful memory.',
  'But what made it special...',
  'Was sharing it with you.',
]

export function CinematicRecap({ photos, onComplete }: CinematicRecapProps) {
  const [playing, setPlaying] = useState(true)
  const [lineIndex, setLineIndex] = useState(0)
  const [photoIndex, setPhotoIndex] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const duration = reducedMotion ? siteConfig.reducedMotionRecapDurationSeconds : siteConfig.recapDurationSeconds

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => setElapsed((value) => value + 1), 1000)
    return () => window.clearInterval(timer)
  }, [playing])

  useEffect(() => {
    if (!playing) return
    if (elapsed >= duration) {
      onComplete()
      return
    }
    setLineIndex(Math.min(lines.length - 1, Math.floor((elapsed / duration) * lines.length)))
  }, [duration, elapsed, onComplete, playing])

  useEffect(() => {
    if (!playing || photos.length === 0) return
    const photoInterval = Math.max(2, duration / photos.length)
    const timer = window.setInterval(() => {
      setPhotoIndex((current) => (current + 1) % photos.length)
    }, photoInterval * 1000)
    return () => window.clearInterval(timer)
  }, [duration, photos.length, playing])

  const replay = () => {
    setElapsed(0)
    setLineIndex(0)
    setPhotoIndex(0)
    setPlaying(true)
  }

  return (
    <section className="cinematic" aria-label="Cinematic recap">
      {photos.length > 0 && (
        <div className="cinematic-photos" aria-hidden="true">
          {photos.map((photo, index) => (
            <img
              key={photo.id}
              className={index === photoIndex ? 'active' : ''}
              src={photo.src}
              alt=""
              loading={index === 0 ? 'eager' : 'lazy'}
            />
          ))}
        </div>
      )}
      <div className="cinematic-vignette" />
      <p className="cinematic-line" aria-live="polite">{lines[lineIndex]}</p>
      {photos.length === 0 && <p className="text-only-recap">Our memories are still waiting to be filled.</p>}
      <div className="recap-controls" aria-label="Recap controls">
        <button className="icon-button" type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? 'Pause recap' : 'Play recap'}>
          {playing ? <Pause /> : <Play />}
        </button>
        <button className="icon-button" type="button" onClick={replay} aria-label="Replay recap"><RotateCcw /></button>
        <button className="icon-button" type="button" onClick={onComplete} aria-label="Skip recap"><SkipForward /></button>
        <span className="recap-progress" aria-hidden="true"><span style={{ width: `${Math.min(100, (elapsed / duration) * 100)}%` }} /></span>
      </div>
    </section>
  )
}
