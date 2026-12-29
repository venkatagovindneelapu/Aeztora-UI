import { HeadlineTicker } from "@/components/ui/headline-ticker";
import { samplePhoto } from "@/lib/sample-photos";

// Sample photos. Put your own in their place.
export default function HeadlineTickerDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <HeadlineTicker
        items={[
          { id: "ferry", tag: "14:52", text: "Evening ferries to Havnes cancelled as the storm turns north", href: "#ferry" },
          { id: "bridge", tag: "14:40", text: "Old bridge closed to lorries until Friday", href: "#bridge" },
          { id: "school", tag: "14:18", text: "Schools on the west coast send pupils home at three", href: "#school" },
          { id: "power", tag: "13:55", text: "Power is back in 4,200 of 5,000 homes", href: "#power" },
        ]}
      />
      <div className="grid gap-3 sm:grid-cols-[3fr_2fr]">
        <img src={samplePhoto("storm")} alt="High waves break over a harbour wall" className="aspect-video size-full rounded-lg object-cover" />
        <div className="flex flex-col gap-2">
          <h3 className="font-heading text-xl font-semibold tracking-tight text-balance">The storm arrives six hours early</h3>
          <p className="text-sm text-pretty text-muted-foreground">
            Gusts of 31 metres a second reached the lighthouse at noon. The harbour office asks boat owners to stay away from the pier.
          </p>
        </div>
      </div>
    </div>
  );
}
