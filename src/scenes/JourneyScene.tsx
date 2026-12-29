import { StoryBook } from '../components/storybook/StoryBook'

export function JourneyScene({ onBegin }: { onBegin: () => void }) {
  return (
    <section className="scene journey-scene">
      <StoryBook onBegin={onBegin} />
    </section>
  )
}
