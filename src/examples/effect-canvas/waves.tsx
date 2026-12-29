"use client";

import { EffectCanvas, type EffectFrame } from "@/components/ui/effect-canvas";

function drawLines({ ctx, width, height, time, colour, pointer }: EffectFrame) {
  ctx.strokeStyle = colour;
  for (let y = -6; y < height + 20; y += 11) {
    ctx.globalAlpha = 0.16 + (y / height) * 0.4;
    ctx.beginPath();
    for (let x = 0; x <= width + 8; x += 8) {
      const swell = Math.sin(x * 0.012 + y * 0.03 + time * 0.5) * 5 + Math.sin(x * 0.005 - time * 0.3) * 6;
      const near = Math.exp(-((x - pointer.x) ** 2 + (y - pointer.y) ** 2) / 5200) * pointer.power;
      ctx.lineTo(x, y + swell + Math.sign(y - pointer.y) * near * 26);
    }
    ctx.stroke();
  }
}

export default function EffectCanvasWaves() {
  return (
    <div className="relative h-72 w-full max-w-xl overflow-hidden rounded-xl border bg-card">
      <EffectCanvas draw={drawLines} tone="foreground" />
      <span className="absolute bottom-0 left-0 border-t border-r bg-card px-4 py-2.5 text-sm font-medium">Move the pointer through the water</span>
    </div>
  );
}
