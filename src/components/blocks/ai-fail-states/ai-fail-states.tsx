import { EmptyCase, NothingFoundCase, TooLongCase } from "./cases-files"
import { HalfCase, LimitCase, OfflineCase } from "./cases-talk"

export function AiFailStates() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="grid gap-x-12 gap-y-4 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end">
        <h2 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Something went wrong. Now what?</h2>
        <p className="text-muted-foreground">Six bad moments in a chat. Each one says what happened, keeps your words and has a way out. Try them.</p>
      </div>
      <div className="mt-12 grid gap-px bg-border ring-1 ring-border md:grid-cols-2 lg:grid-cols-3">
        <LimitCase />
        <OfflineCase />
        <TooLongCase />
        <NothingFoundCase />
        <HalfCase />
        <EmptyCase />
      </div>
    </section>
  )
}
