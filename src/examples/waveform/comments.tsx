"use client";

import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Waveform } from "@/components/ui/waveform";
import { facePhoto } from "@/lib/sample-photos";

const peaks = Array.from({ length: 200 }, (_, i) => (0.3 + 0.7 * Math.abs(Math.sin(i * 0.9 + 2))) * (0.5 + 0.5 * Math.abs(Math.sin(i / 23))));
const length = 186;
const notes = [
  { at: 21, name: "Mei", text: "The breath before the first line is lovely. Keep it." },
  { at: 74, name: "Kofi", text: "Snare is a touch loud from here to the chorus." },
  { at: 128, name: "Imogen", text: "Could the strings come in one bar later?" },
];

export default function WaveformComments() {
  const [time, setTime] = React.useState(78);
  const note = notes.findLast((entry) => time >= entry.at);

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Waveform
        aria-label="Position in Neither Road"
        peaks={peaks}
        duration={length}
        value={time}
        onValueChange={setTime}
        bars={64}
        markers={notes.map((entry) => ({
          at: entry.at,
          label: `${entry.name}: ${entry.text}`,
          children: (
            <Avatar className="size-6 ring-2 ring-background">
              <AvatarImage src={facePhoto(entry.name)} alt="" />
              <AvatarFallback>{entry.name[0]}</AvatarFallback>
            </Avatar>
          ),
        }))}
      />
      <p aria-live="polite" className="min-h-10 border-l-2 pl-3 text-sm leading-5 text-pretty">
        {note ? (
          <>
            <span className="font-medium">{note.name}</span> <span className="text-muted-foreground">{note.text}</span>
          </>
        ) : (
          <span className="text-muted-foreground">No comments up to this point.</span>
        )}
      </p>
    </div>
  );
}
