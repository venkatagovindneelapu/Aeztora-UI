"use client";

import * as React from "react";
import { PauseIcon, PlayIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Waveform } from "@/components/ui/waveform";
import { samplePhoto } from "@/lib/sample-photos";

// A made-up recording: quiet start, two loud parts, a soft end. Read real peaks from your file.
const peaks = Array.from({ length: 240 }, (_, i) => {
  const part = i < 40 ? 0.35 : i < 110 ? 0.85 : i < 140 ? 0.4 : i < 210 ? 1 : 0.5 - (i - 210) / 80;
  return part * (0.45 + 0.55 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.31)));
});
const length = 214;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function WaveformDemo() {
  const [time, setTime] = React.useState(72);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => {
    if (!playing) return;
    const tick = setInterval(() => setTime((at) => (at + 0.1 >= length ? 0 : at + 0.1)), 100);
    return () => clearInterval(tick);
  }, [playing]);

  return (
    <div className="flex w-full max-w-xl flex-col gap-4 rounded-xl bg-card p-4 shadow-raised ring-1 ring-foreground/10">
      <div className="flex items-center gap-3">
        <img src={samplePhoto("speaker")} alt="" className="size-11 rounded-md object-cover" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">Forty Hertz, rough mix 3</p>
          <p className="text-xs text-muted-foreground tabular-nums">
            {clock(time)} of {clock(length)}
          </p>
        </div>
        <Button size="icon-lg" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)}>
          {playing ? <PauseIcon className="fill-current" /> : <PlayIcon className="fill-current" />}
        </Button>
      </div>
      <Waveform peaks={peaks} duration={length} value={time} onValueChange={setTime} height={84} />
    </div>
  );
}
