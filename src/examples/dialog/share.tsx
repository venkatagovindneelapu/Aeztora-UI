"use client";

import * as React from "react";
import { CheckIcon, LinkIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { facePhoto } from "@/lib/sample-photos";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

const people = [
  { name: "Ines Moreau", email: "ines@fieldnotes.co", role: "Owner" },
  { name: "Tomasz Zielinski", email: "tomasz@fieldnotes.co", role: "Can edit" },
  { name: "Adaeze Obi", email: "adaeze@fieldnotes.co", role: "Can view" },
];

export default function DialogShare() {
  const [copied, setCopied] = React.useState(false);

  return (
    <Dialog onOpenChange={() => setCopied(false)}>
      <DialogTrigger render={<Button />}>Share</DialogTrigger>
      <DialogContent size="lg">
        <DialogHeader>
          <DialogTitle>Share “Autumn campaign”</DialogTitle>
          <DialogDescription>People you add get an email with a link.</DialogDescription>
        </DialogHeader>
        <form className="flex gap-2" onSubmit={(event) => event.preventDefault()}>
          <Input type="email" placeholder="name@company.com" aria-label="Email address" />
          <Button type="submit">Invite</Button>
        </form>
        <ul className="flex flex-col gap-3">
          {people.map((person) => (
            <li key={person.email} className="flex items-center gap-2.5">
              <Avatar>
                <AvatarImage src={facePhoto(person.name)} alt="" />
                <AvatarFallback className="text-xs">
                  {person.name.split(" ").map((part) => part[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1 leading-5">
                <p className="truncate font-medium">{person.name}</p>
                <p className="truncate text-xs text-muted-foreground">{person.email}</p>
              </div>
              {person.role === "Owner" ? (
                <span className="pr-2.5 text-muted-foreground">Owner</span>
              ) : (
                <NativeSelect size="sm" defaultValue={person.role} aria-label={`Access for ${person.name}`}>
                  <NativeSelectOption>Can edit</NativeSelectOption>
                  <NativeSelectOption>Can view</NativeSelectOption>
                  <NativeSelectOption>Remove</NativeSelectOption>
                </NativeSelect>
              )}
            </li>
          ))}
        </ul>
        <DialogFooter className="sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">Only people on this list can open the link.</p>
          <Button variant="outline" onClick={() => setCopied(true)}>
            {copied ? <CheckIcon data-icon="inline-start" /> : <LinkIcon data-icon="inline-start" />}
            {copied ? "Link copied" : "Copy link"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
