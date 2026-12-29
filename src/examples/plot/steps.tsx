"use client";

import { Plot, PlotCrosshair, PlotDot, PlotReveal, PlotTip, PlotXAxis, PlotYAxis, plotLine, plotScale } from "@/components/ui/plot";

// The day rate of a rental van. It only changes on a few dates, so a slope between them would be wrong.
const changes = [
  { month: "Jan", rate: 62 }, { month: "Feb", rate: 62 }, { month: "Mar", rate: 68 }, { month: "Apr", rate: 74 },
  { month: "May", rate: 74 }, { month: "Jun", rate: 89 }, { month: "Jul", rate: 96 }, { month: "Aug", rate: 96 },
  { month: "Sep", rate: 78 }, { month: "Oct", rate: 70 }, { month: "Nov", rate: 64 }, { month: "Dec", rate: 71 },
];

export default function PlotSteps() {
  const place = ({ width, height }: { width: number; height: number }) => {
    const x = plotScale([0, changes.length], [0, width]);
    const y = plotScale([50, 100], [height, 0]);
    return { x, y, points: changes.map((change, i) => ({ x: x(i), y: y(change.rate) })) };
  };

  return (
    <Plot
      label="Day rate of a van per month"
      height={220}
      className="max-w-xl"
      margin={{ left: 36 }}
      columns={["Month", "Day rate"]}
      rows={changes.map(({ month, rate }) => ({ name: month, values: [`$${rate}`] }))}
      stops={(area) => place(area).points}
      tooltip={(i) => <PlotTip title={changes[i].month} rows={[{ label: "Day rate", value: `$${changes[i].rate}` }]} />}
    >
      {(area) => {
        const { x, y, points } = place(area);
        const point = area.active === null ? undefined : points[area.active];
        const line = plotLine([...points, { x: area.width, y: points[points.length - 1].y }], "step");
        return (
          <>
            <PlotYAxis ticks={[50, 75, 100]} scale={y} format={(value) => `$${value}`} />
            <PlotXAxis ticks={changes.map(({ month }, i) => ({ x: x(i + 0.5), label: month }))} />
            {point ? <PlotCrosshair x={point.x} /> : null}
            <PlotReveal>
              <path d={`${line}V${area.height}H0Z`} className="fill-chart-3/10" />
              <path d={line} fill="none" strokeWidth={2} className="stroke-chart-3" />
            </PlotReveal>
            {point ? <PlotDot cx={point.x} cy={point.y} color="var(--chart-3)" /> : null}
          </>
        );
      }}
    </Plot>
  );
}
