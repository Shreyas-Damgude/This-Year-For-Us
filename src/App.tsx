import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { InvitationScene } from './scenes/InvitationScene'
import { JourneyScene } from './scenes/JourneyScene'
import { ChaptersScene } from './scenes/ChaptersScene'
import { FinaleScene } from './scenes/FinaleScene'
import type { Scene } from './types'

export default function App() {
  const [scene, setScene] = useState<Scene>('invitation')
  const [chapter, setChapter] = useState(0)

  const goToChapter = (index: number) => {
    setChapter(index)
    setScene('chapters')
  }

  return (
    <main id="main-content">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${scene}-${scene === 'chapters' ? chapter : ''}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55 }}
        >
          {scene === 'invitation' && <InvitationScene onBegin={() => setScene('journey')} />}
          {scene === 'journey' && <JourneyScene onBegin={() => goToChapter(0)} />}
          {scene === 'chapters' && (
            <ChaptersScene
              initialIndex={chapter}
              onFinale={() => setScene('finale')}
              onBackToJourney={() => setScene('journey')}
            />
          )}
          {scene === 'finale' && (
            <FinaleScene
              onRelive={() => setScene('invitation')}
              onBackToMemories={() => goToChapter(11)}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </main>
  )
}
