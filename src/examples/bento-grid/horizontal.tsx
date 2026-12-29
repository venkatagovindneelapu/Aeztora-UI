import { BentoCell, BentoContent, BentoGrid, BentoLabel, BentoMedia, BentoText, BentoTitle } from "@/components/ui/bento-grid";
import { Sparkline } from "@/components/ui/sparkline";

const tide = [1.2, 2.1, 3.4, 4.2, 4.6, 4.1, 3.0, 1.9, 1.1, 0.8, 1.4, 2.6, 3.8, 4.5, 4.4, 3.5, 2.2];
const rows = [
  { name: "High water", value: "06:42", note: "4.6 m" },
  { name: "Low water", value: "12:58", note: "0.8 m" },
];

export default function BentoGridHorizontal() {
  return (
    <BentoGrid columns={2} className="max-w-2xl [--bento-row:--spacing(12)]">
      <BentoCell colSpan={2} rowSpan={3} orientation="horizontal">
        <BentoContent className="justify-end">
          <BentoLabel>Today at the slipway</BentoLabel>
          <BentoTitle>Launch on a rising tide</BentoTitle>
          <BentoText>The curve is for your own mooring, not the nearest port.</BentoText>
        </BentoContent>
        <BentoMedia className="justify-end gap-2 p-3">
          <p className="text-2xl font-semibold tracking-tight tabular-nums">
            3.4 m <span className="text-sm font-normal text-muted-foreground">and rising</span>
          </p>
          <Sparkline data={tide} variant="area" showEnd label="Tide height" className="h-16 w-full text-brand" />
        </BentoMedia>
      </BentoCell>
      {rows.map((row) => (
        <BentoCell key={row.name}>
          <BentoMedia className="flex-row items-center justify-between p-3 tabular-nums">
            <span className="font-medium">{row.name}</span>
            <span>
              {row.value} <span className="text-muted-foreground">{row.note}</span>
            </span>
          </BentoMedia>
        </BentoCell>
      ))}
    </BentoGrid>
  );
}
