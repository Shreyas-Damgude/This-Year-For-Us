import { useState } from 'react'
import { motion } from 'motion/react'

export function GiftBox({ onOpen }: { onOpen: () => void }) {
  const [opened, setOpened] = useState(false)
  const open = () => {
    setOpened(true)
    window.setTimeout(onOpen, 1250)
  }

  return (
    <section className="gift-stage" aria-labelledby="gift-title">
      <p className="eyebrow">One more secret</p>
      <h1 id="gift-title">Wait... There's one more thing.</h1>
      <motion.div
        className={`gift-box ${opened ? 'is-open' : ''}`}
        animate={opened ? { scale: [1, 1.03, 1] } : { scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="gift-lid"><span /></div>
        <div className="gift-ribbon"><span /></div>
        <div className="gift-body" />
        <div className="gift-envelope" aria-hidden="true">❤️</div>
      </motion.div>
      <button className="button primary" type="button" onClick={open} disabled={opened}>
        {opened ? 'For you...' : 'Open Your Gift ❤️'}
      </button>
    </section>
  )
}
