import { samplePhoto } from "@/lib/sample-photos"

import { asTitle, DOMAIN } from "./address"

const slots = ["Tue 9:30", "Tue 14:00", "Thu 11:15"]

/** How the address looks when somebody sends it in a chat. */
export function LinkCard({ name }: { name: string }) {
  return (
    <figure className="w-full lg:max-w-md">
      <div className="grid grid-cols-[7.5rem_1fr] overflow-hidden rounded-xl border bg-card shadow-raised sm:grid-cols-[10rem_1fr]">
        {/* Sample photo. Put your own in its place. */}
        <img src={samplePhoto("bread")} alt="A cut loaf of sourdough in brown paper" className="size-full object-cover" />
        <div className="min-w-0 p-4">
          <p className="truncate font-mono text-xs text-muted-foreground">
            {name || "yourname"}
            {DOMAIN}
          </p>
          <p className="mt-1.5 truncate text-lg font-semibold tracking-tight">{asTitle(name)}</p>
          <p className="mt-0.5 text-sm text-muted-foreground">Bread courses for two, in a real kitchen</p>
          <ul aria-label="Next free times" className="mt-4 flex flex-wrap gap-1.5">
            {slots.map((slot) => (
              <li key={slot} className="rounded-md bg-muted px-2 py-1 text-xs font-medium tabular-nums">
                {slot}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">This is what people see when you send it.</figcaption>
    </figure>
  )
}
