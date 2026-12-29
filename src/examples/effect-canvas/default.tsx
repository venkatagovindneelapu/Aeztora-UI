"use client";

import { EffectCanvas, type EffectFrame } from "@/components/ui/effect-canvas";

/** Rings around a point, like a depth sounder. This function is all you write. */
function drawSounder({ ctx, width, height, time, colour }: EffectFrame) {
  const x = width * 0.8;
  const y = height * 0.5;
  const reach = Math.hypot(width, height) * 0.5;
  ctx.strokeStyle = colour;
  for (let ring = 0; ring < 9; ring++) {
    const part = (ring / 9 + time * 0.045) % 1;
    ctx.globalAlpha = Math.sin(part * Math.PI) * 0.55;
    ctx.beginPath();
    ctx.arc(x, y, part * reach, 0, Math.PI * 2);
    ctx.stroke();
  }
}

export default function EffectCanvasDemo() {
  return (
    <div className="relative flex h-72 w-full max-w-xl flex-col justify-between overflow-hidden rounded-xl border bg-card p-5">
      <EffectCanvas draw={drawSounder} />
      <p className="relative font-mono text-xs tracking-widest text-muted-foreground uppercase">Station 14, Vestfjord</p>
      <div className="relative">
        <p className="font-heading text-5xl font-semibold tracking-tight tabular-nums">41.6 m</p>
        <p className="mt-1 text-sm text-muted-foreground">Depth below the keel</p>
      </div>
    </div>
  );
}
