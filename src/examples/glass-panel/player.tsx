"use client";

import * as React from "react";
import { PauseIcon, PlayIcon, SkipBackIcon, SkipForwardIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Slider } from "@/components/ui/slider";
import { samplePhoto } from "@/lib/sample-photos";

const LENGTH = 1494;
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

export default function GlassPanelPlayer() {
  const [playing, setPlaying] = React.useState(false);
  const [at, setAt] = React.useState(512);
  React.useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setAt((now) => Math.min(LENGTH, now + 1)), 1000);
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <div className="relative flex aspect-square w-full max-w-sm items-end overflow-hidden rounded-xl p-3">
      {/* Sample photo. Put your own in its place. */}
      <img src={samplePhoto("storm")} alt="A wave breaking over a harbour wall with a lighthouse" className="absolute inset-0 size-full object-cover" />
      <GlassPanel light="top" className="w-full p-4">
        <p className="font-medium">The keeper who stayed</p>
        <p className="text-sm">Shoreline, episode 31</p>
        <Slider aria-label="Position" className="mt-4" min={0} max={LENGTH} value={at} onValueChange={(value) => setAt(Number(value))} />
        <div className="mt-2 flex justify-between text-xs tabular-nums">
          <span>{clock(at)}</span>
          <span>{clock(LENGTH)}</span>
        </div>
        <div className="mt-1 flex items-center justify-center gap-2">
          <Button variant="ghost" size="icon-lg" aria-label="Back 15 seconds" onClick={() => setAt((now) => Math.max(0, now - 15))}><SkipBackIcon /></Button>
          <Button size="icon-lg" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)}>{playing ? <PauseIcon /> : <PlayIcon />}</Button>
          <Button variant="ghost" size="icon-lg" aria-label="Forward 15 seconds" onClick={() => setAt((now) => Math.min(LENGTH, now + 15))}><SkipForwardIcon /></Button>
        </div>
      </GlassPanel>
    </div>
  );
}
