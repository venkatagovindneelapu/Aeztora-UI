import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { GoalPaceList, GoalPaceRow } from "@/components/ui/goal-pace";
import { facePhoto } from "@/lib/sample-photos";

const people = [
  { name: "Ingrid Sol", value: 74, target: 90 },
  { name: "Kwame Osei", value: 52, target: 90 },
  { name: "Mila Horvat", value: 61, target: 80 },
  { name: "Rui Tavares", value: 60, target: 60 },
];

// Sample photos. Put your own in their place.
export default function GoalPaceTeamDemo() {
  return (
    <div className="w-full max-w-lg rounded-xl bg-card p-4 shadow-raised ring-1 ring-foreground/10">
      <p className="mb-4 text-sm font-medium">Home visits this quarter</p>
      <GoalPaceList start="2026-10-01" end="2026-12-31" today="2026-12-04">
        {people.map((person) => (
          <GoalPaceRow key={person.name} value={person.value} target={person.target}>
            <Avatar size="sm">
              <AvatarImage src={facePhoto(person.name)} alt="" />
              <AvatarFallback>{person.name[0]}</AvatarFallback>
            </Avatar>
            <span className="truncate">{person.name}</span>
          </GoalPaceRow>
        ))}
      </GoalPaceList>
    </div>
  );
}
