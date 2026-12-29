import { Avatar, AvatarFallback, AvatarImage, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar";
import { facePhoto } from "@/lib/sample-photos";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const people = [
  { name: "Maya Okafor", initials: "MO" },
  { name: "Jonas Lindqvist", initials: "JL" },
  { name: "Priya Raman", initials: "PR" },
  { name: "Hana Sato", initials: "HS" },
];

export default function AvatarGroupDemo() {
  return (
    <TooltipProvider>
      <AvatarGroup role="group" aria-label="People on this project">
        {people.map((person) => (
          <Tooltip key={person.name}>
            <TooltipTrigger
              aria-label={person.name}
              className="relative rounded-full outline-none hover:z-10 focus-visible:z-10 focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <Avatar>
                <AvatarImage src={facePhoto(person.name)} alt="" />
                <AvatarFallback>{person.initials}</AvatarFallback>
              </Avatar>
            </TooltipTrigger>
            <TooltipContent>{person.name}</TooltipContent>
          </Tooltip>
        ))}
        <AvatarGroupCount aria-label="6 more people">+6</AvatarGroupCount>
      </AvatarGroup>
    </TooltipProvider>
  );
}
