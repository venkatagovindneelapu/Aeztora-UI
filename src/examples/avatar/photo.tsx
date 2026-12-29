"use client";

import * as React from "react";
import { UserIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { facePhoto } from "@/lib/sample-photos";

export default function AvatarPhoto() {
  const [photo, setPhoto] = React.useState(facePhoto("Mira Okafor"));
  const input = React.useRef<HTMLInputElement>(null);

  return (
    <div className="flex items-center gap-4">
      <Avatar size="xl">
        <AvatarImage src={photo} alt="Your photo" />
        <AvatarFallback>
          <UserIcon />
        </AvatarFallback>
      </Avatar>
      <div className="grid gap-1.5">
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => input.current?.click()}>
            {photo ? "Change photo" : "Upload photo"}
          </Button>
          {photo ? (
            <Button variant="ghost" size="sm" onClick={() => setPhoto(undefined)}>
              Remove
            </Button>
          ) : null}
        </div>
        <p className="text-xs text-muted-foreground">Square JPG or PNG, up to 2 MB.</p>
      </div>
      <input
        ref={input}
        type="file"
        accept="image/png,image/jpeg"
        aria-label="Photo"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) setPhoto(URL.createObjectURL(file));
        }}
      />
    </div>
  );
}
