"use client";

import * as React from "react";
import { Plot, PlotCrosshair, PlotDot, PlotReveal, PlotXAxis, PlotYAxis, plotLine, plotScale } from "@/components/ui/plot";

// One lap of a hill run: every 500 metres, the height and the heart rate.
const altitude = [120, 134, 158, 190, 231, 262, 281, 276, 243, 205, 171, 146, 128];
const heart = [118, 131, 144, 156, 167, 174, 178, 169, 158, 149, 143, 138, 131];
const plots = [
  { name: "Altitude", unit: "m", values: altitude, ticks: [100, 200, 300], color: "var(--chart-3)" },
  { name: "Heart rate", unit: "bpm", values: heart, ticks: [100, 140, 180], color: "var(--chart-4)" },
];
const distance = (i: number) => `${(i * 0.5).toFixed(1)} km`;

export default function PlotLinked() {
  const [active, setActive] = React.useState<number | null>(null);
  const at = active ?? altitude.length - 1;

  return (
    <div className="grid w-full max-w-xl gap-5">
      {plots.map(({ name, unit, values, ticks, color }, row) => {
        const place = ({ width, height }: { width: number; height: number }) => {
          const x = plotScale([0, values.length - 1], [0, width]);
          const y = plotScale([ticks[0], ticks[2]], [height, 0]);
          return { y, points: values.map((value, i) => ({ x: x(i), y: y(value) })) };
        };
        return (
          <div key={name}>
            <div className="mb-2 flex items-baseline justify-between text-sm">
              <span className="text-muted-foreground">{name}</span>
              <span className="tabular-nums">
                <span className="font-medium">{values[at]}</span> {unit}
                <span className="ml-2 text-muted-foreground">{distance(at)}</span>
              </span>
            </div>
            <Plot
              label={`${name} along the lap`}
              height={row ? 128 : 108}
              margin={{ left: 32, bottom: row ? 24 : 4 }}
              columns={["Distance", name]}
              rows={values.map((value, i) => ({ name: distance(i), values: [`${value} ${unit}`] }))}
              active={active}
              onActiveChange={setActive}
              stops={(area) => place(area).points}
            >
              {(area) => {
                const { y, points } = place(area);
                return (
                  <>
                    <PlotYAxis ticks={ticks} scale={y} />
                    {row ? <PlotXAxis ticks={points.map(({ x }, i) => ({ x, label: distance(i) })).filter((_, i) => i % 2 === 0)} /> : null}
                    <PlotReveal>
                      <path d={plotLine(points)} fill="none" stroke={color} strokeWidth={2} />
                    </PlotReveal>
                    {active === null ? null : (
                      <>
                        <PlotCrosshair x={points[active].x} />
                        <PlotDot cx={points[active].x} cy={points[active].y} color={color} />
                      </>
                    )}
                  </>
                );
              }}
            </Plot>
          </div>
        );
      })}
    </div>
  );
}
