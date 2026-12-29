import { useState } from 'react'
import { motion } from 'motion/react'
import { messages } from '../../data/messages'

export function StoryBook({ onBegin }: { onBegin: () => void }) {
  const [opened, setOpened] = useState(false)

  return (
    <section className="journey" aria-labelledby="journey-title">
      <motion.div
        className={`storybook ${opened ? 'is-open' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={opened ? 'Storybook is open' : 'Open the storybook'}
        onClick={() => setOpened(true)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            setOpened(true)
          }
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="book-cover">
          <span className="book-border" />
          <p className="book-kicker">A memory collection</p>
          <h1 id="journey-title">Our 2026</h1>
          <p className="book-subtitle">{messages.journeySubtitle}</p>
          <span className="book-heart">❤️</span>
        </div>
        <div className="book-pages" aria-hidden="true">
          <p>{messages.journeyIntro}</p>
        </div>
      </motion.div>
      {opened && (
        <motion.div className="journey-copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p>{messages.journeyIntro}</p>
          <button className="button primary" type="button" onClick={onBegin}>Begin Our Story</button>
        </motion.div>
      )}
    </section>
  )
}
