import { Envelope } from '../components/envelope/Envelope'

export function InvitationScene({ onBegin }: { onBegin: () => void }) {
  return (
    <section className="scene invitation-scene">
      <Envelope onBegin={onBegin} />
    </section>
  )
}
