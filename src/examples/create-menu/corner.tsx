"use client";

import * as React from "react";
import { CameraIcon, MapPinIcon, MicIcon, PencilLineIcon } from "lucide-react";
import { CreateMenu } from "@/components/ui/create-menu";
import { samplePhoto } from "@/lib/sample-photos";

const said: Record<string, string> = {
  note: "New note, day 4",
  photo: "Camera is ready",
  voice: "Recording, 0:00",
  place: "Pin set at the lake",
};

export default function CreateMenuCorner() {
  const [line, setLine] = React.useState("Day 4, up to the lake");

  return (
    <div className="relative h-88 w-full max-w-72 overflow-hidden rounded-xl bg-card shadow-raised ring-1 ring-foreground/10">
      {/* Sample photo. Put your own in its place. */}
      <img src={samplePhoto("lake")} alt="A mountain lake" className="h-52 w-full object-cover" />
      <div className="p-4 text-sm">
        <p aria-live="polite" className="text-lg leading-6 font-semibold tracking-tight">{line}</p>
        <p className="mt-1 max-w-44 text-pretty text-muted-foreground">Cold morning, no wind. Two boats and nobody else.</p>
      </div>
      <CreateMenu
        variant="stack"
        label="Add to the diary"
        className="absolute right-3 bottom-3"
        onCreate={(kind) => setLine(said[kind])}
        items={[
          { value: "place", label: "Place", icon: <MapPinIcon /> },
          { value: "voice", label: "Voice note", icon: <MicIcon /> },
          { value: "photo", label: "Photo", icon: <CameraIcon /> },
          { value: "note", label: "Note", icon: <PencilLineIcon /> },
        ]}
      />
    </div>
  );
}
