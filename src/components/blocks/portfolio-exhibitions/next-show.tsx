import { samplePhoto } from "@/lib/sample-photos"

/** The poster of the show that comes next. Text and photo stand apart, so both can be read. */
export function NextShow() {
  return (
    <article className="bg-card shadow-raised ring-1 ring-foreground/10">
      <div className="flex justify-between gap-4 px-4 py-3 text-xs">
        <p className="font-medium">Next</p>
        <p className="text-muted-foreground tabular-nums">3 April to 30 May 2027</p>
      </div>
      {/* Sample photo. Put your own in its place. */}
      <img src={samplePhoto("lighthouse-night")} alt="A lighthouse beam over dark rocks at night" className="aspect-[4/3] w-full object-cover" />
      <div className="px-4 pt-4 pb-5">
        <h3 className="font-heading text-6xl leading-[0.85] font-normal tracking-tight">Night watch</h3>
        <div className="mt-5 grid grid-cols-2 gap-4 text-xs">
          <p>
            Pier Rooms
            <br />
            2 North Quay, Saint Odran
          </p>
          <p className="text-muted-foreground">
            Opening on 3 April at 18:00.
            <br />
            The room is dark. Bring a torch.
          </p>
        </div>
      </div>
    </article>
  )
}
