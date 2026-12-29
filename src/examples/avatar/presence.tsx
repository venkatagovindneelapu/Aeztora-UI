import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { facePhoto } from "@/lib/sample-photos";

const people = [
  { name: "Maya", initials: "MO", status: "online", word: "Online" },
  { name: "Jonas", initials: "JL", status: "away", word: "Away" },
  { name: "Priya", initials: "PR", status: "busy", word: "Busy" },
  { name: "Tomás", initials: "TR", status: "offline", word: "Offline" },
] as const;

export default function AvatarPresence() {
  return (
    <ul className="grid grid-cols-2 gap-x-10 gap-y-4 sm:flex">
      {people.map((person) => (
        <li key={person.name} className="flex items-center gap-2.5 text-sm">
          <Avatar size="lg">
            <AvatarImage src={facePhoto(person.name)} alt="" />
            <AvatarFallback>{person.initials}</AvatarFallback>
            <AvatarBadge status={person.status} />
          </Avatar>
          <div className="leading-tight">
            <p className="font-medium">{person.name}</p>
            <p className="text-xs text-muted-foreground">{person.word}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
