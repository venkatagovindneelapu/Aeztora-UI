import { SectionDots } from "@/components/ui/section-dots";
import { samplePhoto } from "@/lib/sample-photos";

// Sample photos. Put your own in their place.
const sections = [
  { id: "stay-arrive", title: "Arrive", photo: "beach-path", alt: "A sandy path through dune grass to the sea", line: "Twelve minutes from the ferry", text: "All of it on foot. We carry the bags." },
  { id: "stay-sleep", title: "Sleep", photo: "lamp-bedside", alt: "A bed with white linen and a copper lamp", line: "Six rooms, all on the quiet side", text: "Wool blankets, no television, thick walls." },
  { id: "stay-eat", title: "Eat", photo: "bread", alt: "A cut loaf of dark bread", line: "Bread at eight, fish at seven", text: "One table for everybody, fourteen chairs." },
  { id: "stay-swim", title: "Swim", photo: "wave", alt: "The inside of a breaking wave", line: "Warm enough from June", text: "Brave enough in March. The sauna is on all year." },
  { id: "stay-find", title: "Find us", photo: "lighthouse", alt: "A lighthouse on a dark headland", line: "Look for the light, turn left", text: "Fyrholm 1, the last house before the water." },
];

export default function SectionDotsDemo() {
  return (
    <div className="relative w-full max-w-md overflow-hidden rounded-xl ring-1 ring-foreground/10">
      <div tabIndex={0} role="region" aria-label="Guest house Fyrholm" className="h-72 snap-y snap-mandatory overflow-y-auto outline-none [scrollbar-width:none]">
        {sections.map((section) => (
          <section key={section.id} id={section.id} aria-label={section.title} className="relative h-full snap-start">
            <img src={samplePhoto(section.photo)} alt={section.alt} className="size-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 m-3 mr-17 rounded-lg bg-popover p-3 text-popover-foreground shadow-floating ring-1 ring-foreground/10">
              <h3 className="font-heading text-xl font-semibold tracking-tight">{section.line}</h3>
              <p className="mt-0.5 text-sm text-muted-foreground">{section.text}</p>
            </div>
          </section>
        ))}
      </div>
      <SectionDots sections={sections} names="current" className="absolute top-1/2 right-3 -translate-y-1/2" />
    </div>
  );
}
