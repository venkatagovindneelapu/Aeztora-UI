"use client";

import * as React from "react";
import { PauseIcon, PlayIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CaptionLine, CaptionTrack, type CaptionCue } from "@/components/ui/caption-track";
import { Slider } from "@/components/ui/slider";
import { samplePhoto } from "@/lib/sample-photos";

const cues: CaptionCue[] = [
  { from: 0, to: 3.4, text: "The tide turns here twice a day," },
  { from: 3.4, to: 7.2, text: "and the boats just wait for it, lying on their sides." },
  { from: 7.8, to: 11.6, text: "My grandfather called it the only honest clock in town." },
  { from: 12, to: 15.4, text: "You cannot be early, and you cannot argue." },
];

export default function CaptionTrackDemo() {
  const [time, setTime] = React.useState(5.6);
  const [playing, setPlaying] = React.useState(false);

  // A stand-in for your player. Pass its current time instead.
  React.useEffect(() => {
    if (!playing) return;
    const tick = setInterval(() => setTime((at) => (at > 16 ? 0 : at + 0.05)), 50);
    return () => clearInterval(tick);
  }, [playing]);

  return (
    <div className="w-full max-w-lg overflow-hidden rounded-xl bg-card shadow-raised ring-1 ring-foreground/10">
      <img src={samplePhoto("low-tide")} alt="Small boats lying on the sand at low tide" className="aspect-2/1 w-full object-cover" />
      <CaptionTrack cues={cues} time={time} className="px-6 pt-5 pb-3">
        <CaptionLine />
      </CaptionTrack>
      <div className="flex items-center gap-3 border-t px-3 py-2.5">
        <Button variant="outline" size="icon" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)}>
          {playing ? <PauseIcon className="fill-current" /> : <PlayIcon className="fill-current" />}
        </Button>
        <Slider aria-label="Position" min={0} max={16} step={0.1} value={time} onValueChange={(next) => setTime(Number(next))} />
        <span className="w-9 shrink-0 text-right text-xs text-muted-foreground tabular-nums">0:{String(Math.floor(time)).padStart(2, "0")}</span>
      </div>
    </div>
  );
}
