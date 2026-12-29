"use client";

import * as React from "react";
import { PauseIcon, PlayIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CaptionTrack, CaptionTranscript, type CaptionCue } from "@/components/ui/caption-track";

const cues: CaptionCue[] = [
  { from: 0, to: 4, speaker: "Priya", text: "Let us start with the returns. What changed in March?" },
  { from: 4, to: 9, speaker: "Tomas", text: "We put real measurements on the size page, taken from the garment." },
  { from: 9, to: 13, speaker: "Tomas", text: "Returns for wrong size went from 14 to 9 percent." },
  { from: 13, to: 16, speaker: "Priya", text: "And did people buy less, or more?" },
  { from: 16, to: 21, speaker: "Tomas", text: "Slightly more. Jackets went up the most, by about a tenth." },
  { from: 21, to: 26, speaker: "Leila", text: "I would like to do the same for shoes before the autumn." },
  { from: 26, to: 30, speaker: "Priya", text: "Good. Write down what you need and send it today." },
];

export default function CaptionTrackTranscript() {
  const [time, setTime] = React.useState(10.6);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => {
    if (!playing) return;
    const tick = setInterval(() => setTime((at) => (at > 30 ? 0 : at + 0.1)), 100);
    return () => clearInterval(tick);
  }, [playing]);

  return (
    <section className="w-full max-w-md overflow-hidden rounded-xl bg-card shadow-raised ring-1 ring-foreground/10">
      <header className="flex items-center justify-between gap-3 border-b py-2 pr-2 pl-3">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium">Monday call, returns</h3>
          <p className="text-xs text-muted-foreground">3 people, 12 May</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setPlaying(!playing)}>
          {playing ? <PauseIcon className="fill-current" /> : <PlayIcon className="fill-current" />}
          {playing ? "Pause" : "Play"}
        </Button>
      </header>
      <CaptionTrack cues={cues} time={time} onSeek={setTime}>
        <CaptionTranscript className="pb-2" />
      </CaptionTrack>
    </section>
  );
}
