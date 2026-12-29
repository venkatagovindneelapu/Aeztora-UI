"use client";

import * as React from "react";
import { BackToTop } from "@/components/ui/back-to-top";
import { samplePhoto } from "@/lib/sample-photos";

const days = [
  { day: "Day 1", title: "Up to the first hut", text: "Nine kilometres through spruce, then a steep hour above the tree line. The spring at the bend runs all summer, so carry one bottle and not three." },
  { day: "Day 2", title: "The long shoulder", text: "The path stays level at 1,900 metres and you see the lake the whole way. Leave before eight. Clouds come in after lunch and the last part has no shelter." },
  { day: "Day 3", title: "Down to the water", text: "Six hundred metres down in one go. Take poles. The boat goes back at 15:10 and again at 17:40, and the skipper takes cards." },
];

export default function BackToTopDemo() {
  const page = React.useRef<HTMLDivElement>(null);

  // The example opens halfway, so that the button is there to see.
  React.useEffect(() => {
    page.current?.scrollTo({ top: 330 });
  }, []);

  return (
    <div className="relative w-full max-w-md overflow-hidden rounded-xl bg-card shadow-raised ring-1 ring-foreground/10">
      <div ref={page} tabIndex={0} role="region" aria-label="Three days around the lake" className="h-72 overflow-y-auto outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset">
        {/* Sample photo. Put your own in its place. */}
        <img src={samplePhoto("lake")} alt="A mountain lake with steep walls around it" className="aspect-[2/1] w-full object-cover" />
        <div className="grid gap-7 p-5 pb-16">
          <h3 className="font-heading text-2xl font-semibold tracking-tight text-balance">Three days around the lake</h3>
          {days.map((item) => (
            <section key={item.day}>
              <p className="font-mono text-xs text-muted-foreground">{item.day}</p>
              <h4 className="mt-1 font-medium">{item.title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </section>
          ))}
        </div>
      </div>
      <BackToTop container={page} showAfter={120} className="absolute right-4 bottom-4" />
    </div>
  );
}
