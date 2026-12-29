import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { GlidingTooltip, GlidingTooltipTrigger } from "@/components/ui/gliding-tooltip";
import { facePhoto } from "@/lib/sample-photos";

const crew = [
  { name: "Ingrid Moe", job: "Skipper", note: "At the helm until 14:00" },
  { name: "Rahul Das", job: "Engine", note: "Asleep, wake him for smoke only" },
  { name: "Odile Marchand", job: "Cook", note: "Soup at noon" },
  { name: "Finn Aldous", job: "Deck", note: "Painting the rail, mind your sleeves" },
  { name: "Tilda Berg", job: "First trip", note: "Knows three knots" },
];

export default function GlidingTooltipPeople() {
  return (
    <GlidingTooltip side="bottom">
      <div className="flex items-center gap-4">
        <p className="text-sm font-medium">On board</p>
        <div className="flex gap-1">
          {crew.map((person) => (
            <GlidingTooltipTrigger
              key={person.name}
              aria-label={`${person.name}, ${person.job}. ${person.note}`}
              className="rounded-full outline-none transition-[translate] hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
              tip={
                <div className="py-0.5">
                  <p className="font-medium">{person.name}</p>
                  <p className="text-muted-foreground">{person.job}</p>
                  <p className="mt-1.5 border-t pt-1.5">{person.note}</p>
                </div>
              }
            >
              <Avatar size="lg">
                <AvatarImage src={facePhoto(person.name)} alt="" />
                <AvatarFallback>{person.name[0]}</AvatarFallback>
              </Avatar>
            </GlidingTooltipTrigger>
          ))}
        </div>
      </div>
    </GlidingTooltip>
  );
}
