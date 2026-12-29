import { useState } from 'react'
import { motion } from 'motion/react'
import { Heart } from 'lucide-react'
import { messages } from '../../data/messages'

interface EnvelopeProps {
  onBegin: () => void
}

export function Envelope({ onBegin }: EnvelopeProps) {
  const [opened, setOpened] = useState(false)

  return (
    <section className="invitation" aria-labelledby="invitation-title">
      <p className="eyebrow">December 31, 2026</p>
      <h1 id="invitation-title">{messages.invitationHeading}</h1>
      <button
        className={`envelope ${opened ? 'is-open' : ''}`}
        type="button"
        aria-expanded={opened}
        aria-label={opened ? 'Letter is open' : 'Open the envelope'}
        onClick={() => setOpened(true)}
      >
        <span className="envelope-back" aria-hidden="true" />
        <motion.span
          className="letter"
          initial={false}
          animate={opened ? { y: -180, scale: 1 } : { y: 18, scale: 0.96 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="letter-copy">
            {messages.invitationLetter.split('\n\n').map((paragraph) => (
              <span key={paragraph}>{paragraph}</span>
            ))}
          </span>
        </motion.span>
        <span className="envelope-front" aria-hidden="true" />
        <motion.span
          className="envelope-flap"
          initial={false}
          animate={opened ? { rotateX: 180 } : { rotateX: 0 }}
          transition={{ duration: 0.75 }}
          aria-hidden="true"
        />
        {!opened && (
          <span className="wax-seal" aria-hidden="true"><Heart size={18} fill="currentColor" /></span>
        )}
      </button>
      {opened && (
        <motion.button
          className="button primary invitation-button"
          type="button"
          onClick={onBegin}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
        >
          {messages.invitationButton}
        </motion.button>
      )}
    </section>
  )
}
