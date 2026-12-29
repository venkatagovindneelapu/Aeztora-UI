"use client";

import * as React from "react";
import { ArchiveIcon, AtSignIcon, HashIcon, LifeBuoyIcon, MessagesSquareIcon, StarIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { RailNav, RailNavItem, RailNavSeparator, RailNavSpacer } from "@/components/ui/rail-nav";
import { facePhoto } from "@/lib/sample-photos";

const people = [
  { name: "Mirela Aubert", says: "The proofs are back, page 12 is off", at: "10:42" },
  { name: "Rafael Souto", says: "Can we move the press check?", at: "10:15" },
  { name: "Ingrid Moen", says: "Paper arrives on Thursday", at: "09:58" },
  { name: "Kwame Asante", says: "Spine is 11 mm, not 12", at: "Mon" },
];

export default function RailNavCounts() {
  const [open, setOpen] = React.useState("messages");

  return (
    <div className="flex h-80 w-full max-w-lg overflow-hidden rounded-xl bg-background shadow-raised ring-1 ring-foreground/10">
      <RailNav open value={open} onValueChange={setOpen} label="Mail" className="w-(--rail-open) [--rail-open:--spacing(44)]">
        <RailNavItem value="messages" icon={<MessagesSquareIcon />} count={18}>Messages</RailNavItem>
        <RailNavItem value="mentions" icon={<AtSignIcon />} count={3}>Mentions</RailNavItem>
        <RailNavItem value="kept" icon={<StarIcon />}>Kept</RailNavItem>
        <RailNavSeparator />
        <RailNavItem value="press" icon={<HashIcon />}>Press room</RailNavItem>
        <RailNavItem value="archive" icon={<ArchiveIcon />}>Archive</RailNavItem>
        <RailNavSpacer />
        <RailNavItem icon={<LifeBuoyIcon />}>Help</RailNavItem>
      </RailNav>
      <ul className="min-w-0 flex-1 divide-y">
        {people.map(({ name, says, at }) => (
          <li key={name} className="flex h-20 items-center gap-3 px-4 text-sm">
            <Avatar className="max-sm:hidden">
              <AvatarImage src={facePhoto(name)} alt="" />
              <AvatarFallback>{name[0]}</AvatarFallback>
            </Avatar>
            <span className="min-w-0 flex-1">
              <span className="flex gap-2">
                <span className="truncate font-medium">{name}</span>
                <span className="ml-auto text-xs text-muted-foreground tabular-nums">{at}</span>
              </span>
              <span className="block truncate text-muted-foreground">{says}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
