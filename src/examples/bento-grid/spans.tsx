import { BentoCell, BentoGrid, BentoMedia } from "@/components/ui/bento-grid";

const cells = [
  { colSpan: 2, rowSpan: 2 },
  { colSpan: 1, rowSpan: 1 },
  { colSpan: 1, rowSpan: 2 },
  { colSpan: 1, rowSpan: 1 },
  { colSpan: 3, rowSpan: 1 },
  { colSpan: 1, rowSpan: 1 },
];

export default function BentoGridSpans() {
  return (
    <BentoGrid columns={4} fullAt="sm" className="max-w-2xl [--bento-gap:--spacing(2)] [--bento-row:--spacing(24)]">
      {cells.map((cell, i) => (
        <BentoCell key={i} colSpan={cell.colSpan} rowSpan={cell.rowSpan}>
          <BentoMedia className="items-center justify-center font-mono text-xs text-muted-foreground">
            <span className="text-base font-medium text-foreground tabular-nums">
              {cell.colSpan} × {cell.rowSpan}
            </span>
            {cell.colSpan > 1 ? `colSpan={${cell.colSpan}}` : null}
            {cell.rowSpan > 1 ? <span>{`rowSpan={${cell.rowSpan}}`}</span> : null}
          </BentoMedia>
        </BentoCell>
      ))}
    </BentoGrid>
  );
}
