"use client";

import { chartTicks } from "@/components/ui/chart";
import {
  Plot,
  PlotCrosshair,
  PlotDot,
  PlotReveal,
  PlotTip,
  PlotXAxis,
  PlotYAxis,
  plotLine,
  plotScale,
} from "@/components/ui/plot";
import { Tray, TrayAction, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

// Water temperature at the end of the pier, read every two hours.
const readings = [
  ["00:00", 14.2], ["02:00", 13.8], ["04:00", 13.5], ["06:00", 13.6], ["08:00", 14.4], ["10:00", 15.9],
  ["12:00", 17.3], ["14:00", 18.4], ["16:00", 18.7], ["18:00", 18.1], ["20:00", 16.8], ["22:00", 15.6],
].map(([time, value]) => ({ time: String(time), value: Number(value) }));

const ticks = chartTicks(readings.map((reading) => reading.value));
const degrees = (value: number) => `${value.toFixed(1)} °C`;

export default function PlotDemo() {
  const place = ({ width, height }: { width: number; height: number }) => {
    const x = plotScale([0, readings.length - 1], [0, width]);
    const y = plotScale([ticks[0], ticks[ticks.length - 1]], [height, 0]);
    return { y, points: readings.map((reading, i) => ({ x: x(i), y: y(reading.value) })) };
  };

  return (
    <Tray className="w-full max-w-2xl">
      <TrayHeader>
        <TrayTitle>Water at Hornsea pier</TrayTitle>
        <TrayAction className="text-xs text-muted-foreground">Today</TrayAction>
      </TrayHeader>
      <TraySheet>
        <Plot
          label="Water temperature through the day"
          height={220}
          margin={{ left: 28 }}
          columns={["Time", "Temperature"]}
          rows={readings.map(({ time, value }) => ({ name: time, values: [degrees(value)] }))}
          stops={(area) => place(area).points}
          tooltip={(i) => <PlotTip title={readings[i].time} rows={[{ label: "Water", value: degrees(readings[i].value) }]} />}
        >
          {(area) => {
            const { points, y } = place(area);
            const point = area.active === null ? undefined : points[area.active];
            return (
              <>
                <PlotYAxis ticks={ticks} scale={y} />
                <PlotXAxis ticks={points.map(({ x }, i) => ({ x, label: readings[i].time }))} />
                {point ? <PlotCrosshair x={point.x} y={point.y} /> : null}
                <PlotReveal>
                  <path d={plotLine(points)} fill="none" strokeWidth={2} strokeLinejoin="round" className="stroke-chart-1" />
                </PlotReveal>
                {point ? <PlotDot cx={point.x} cy={point.y} /> : null}
              </>
            );
          }}
        </Plot>
      </TraySheet>
    </Tray>
  );
}
