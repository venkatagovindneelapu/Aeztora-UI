import { StretchTabs, StretchTabsList, StretchTabsPanel, StretchTabsTab } from "@/components/ui/stretch-tabs";
import { samplePhoto } from "@/lib/sample-photos";

// Sample photos. Put your own in their place.
const parts = [
  { id: "cabin", name: "The cabin", photo: "cabin", alt: "A red cabin by a dark forest lake", title: "Sleeps five, heats with wood", text: "Two rooms upstairs and a bench by the stove that somebody always falls asleep on." },
  { id: "way", name: "Getting here", photo: "forest", alt: "A river between tall spruces", title: "The last 2 km are on foot", text: "Leave the car at the gate. The sledge in the shed is for your bags." },
  { id: "kitchen", name: "Kitchen", photo: "kettle", alt: "An old steel kettle on a shelf", title: "Bring food, not pans", text: "Everything to cook with is here, and the well water is good." },
  { id: "rules", name: "House rules", photo: "stove", alt: "A small stove burning on the grass", title: "Fires go out before you do", text: "And carry in as much wood as you burned." },
];

export default function StretchTabsDemo() {
  return (
    <StretchTabs defaultValue="cabin" className="w-full max-w-md overflow-hidden rounded-xl bg-card shadow-raised ring-1 ring-foreground/10">
      <StretchTabsList className="px-1">
        {parts.map((part) => (
          <StretchTabsTab key={part.id} value={part.id}>
            {part.name}
          </StretchTabsTab>
        ))}
      </StretchTabsList>
      <div className="overflow-hidden">
        {parts.map((part) => (
          <StretchTabsPanel key={part.id} value={part.id} className="grid gap-4 p-4 sm:grid-cols-[9rem_1fr]">
            <img src={samplePhoto(part.photo)} alt={part.alt} className="aspect-[4/3] w-full rounded-lg object-cover sm:aspect-square" />
            <div className="min-h-24">
              <h3 className="font-heading text-lg font-semibold tracking-tight text-balance">{part.title}</h3>
              <p className="mt-1.5 leading-relaxed text-muted-foreground">{part.text}</p>
            </div>
          </StretchTabsPanel>
        ))}
      </div>
    </StretchTabs>
  );
}
