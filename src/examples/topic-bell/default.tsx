import { TopicBell } from "@/components/ui/topic-bell";
import { samplePhoto } from "@/lib/sample-photos";

// Sample photos. Put your own in their place.
export default function TopicBellDemo() {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl border bg-card text-sm shadow-raised">
      <img src={samplePhoto("lighthouse")} alt="A lighthouse by the sea" className="h-36 w-full object-cover" />
      <div className="flex items-center gap-3 p-4">
        <div className="mr-auto min-w-0">
          <h3 className="font-heading font-medium">Painting the lighthouse</h3>
          <p className="text-muted-foreground">9 posts this week</p>
        </div>
        <TopicBell
          topic="Painting the lighthouse"
          defaultValue="all"
          showLabel
          levels={{
            all: { label: "Every post", hint: "About 9 a week" },
            some: { label: "Big steps", hint: "One or two a month" },
            none: { label: "None", hint: "Posts stay in your feed" },
          }}
        />
      </div>
    </div>
  );
}
