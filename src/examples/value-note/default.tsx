import { ValueNote } from "@/components/ui/value-note";
import { samplePhoto } from "@/lib/sample-photos";

// Sample photo. Put your own in its place.
export default function ValueNoteDemo() {
  return (
    <article className="flex w-full max-w-lg flex-col gap-4 rounded-xl bg-card p-4 shadow-raised ring-1 ring-foreground/10 sm:flex-row sm:gap-5">
      <img src={samplePhoto("bread")} alt="Half a loaf of sourdough on baking paper" className="h-28 w-full shrink-0 rounded-lg object-cover sm:h-auto sm:w-32" />
      <div>
        <p className="text-xs text-muted-foreground">Bakery notes, week 49</p>
        <p className="mt-1.5 font-heading text-lg leading-8 font-medium text-pretty">
          We baked{" "}
          <ValueNote label="Loaves" value={3410} normal={[2600, 3000]} title="More loaves than any week this year" seenBy="Hana looked at it, 9:40">
            The school order came in on Tuesday and stays until the end of term.
          </ValueNote>{" "}
          loaves and sold <ValueNote label="Sold" value={0.94} normal={[0.88, 0.97]} format={{ style: "percent" }} /> of them. The oven used{" "}
          <ValueNote label="Oven" value={612} normal={[640, 760]} title="Less power, more bread" defaultSeen seenBy="Omar looked at it on Friday">
            The new door seal was fitted on Monday morning.
          </ValueNote>{" "}
          kilowatt hours.
        </p>
      </div>
    </article>
  );
}
