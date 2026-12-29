"use client";

import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { FollowButton, type FollowState } from "@/components/ui/follow-button";
import { facePhoto } from "@/lib/sample-photos";

// Sample people and photos. Put your own in their place.
const people = [
  { name: "Hanneke Brouwer", craft: "Bookbinder in Leiden", followers: 4180, start: "following" as FollowState },
  { name: "Tomas Lindqvist", craft: "Builds wooden kayaks", followers: 12640, start: "none" as FollowState },
  { name: "Ximena Rojas", craft: "Maps underground rivers", followers: 890, start: "none" as FollowState },
];

export default function FollowButtonDemo() {
  const [states, setStates] = React.useState(() => people.map((person) => person.start));

  return (
    <ul className="w-full max-w-sm divide-y rounded-xl bg-card shadow-raised ring-1 ring-foreground/10">
      {people.map((person, index) => {
        const extra = Number(states[index] === "following") - Number(person.start === "following");
        return (
          <li key={person.name} className="flex items-center gap-3 px-3.5 py-3">
            <Avatar size="lg">
              <AvatarImage src={facePhoto(person.name)} alt="" />
              <AvatarFallback>{person.name[0]}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{person.name}</p>
              <p className="truncate text-xs text-muted-foreground">{person.craft}</p>
              <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
                {(person.followers + extra).toLocaleString("en-US")} followers
              </p>
            </div>
            <FollowButton
              name={person.name}
              value={states[index]}
              onValueChange={(next) => setStates((all) => all.map((state, i) => (i === index ? next : state)))}
            />
          </li>
        );
      })}
    </ul>
  );
}
