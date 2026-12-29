import { ArrowUpRightIcon } from "lucide-react";
import { BentoCell, BentoContent, BentoGrid, BentoLabel, BentoText } from "@/components/ui/bento-grid";

const facts = [
  { label: "Uptime", value: "99.98%", text: "Over the last 90 days, measured from six cities.", colSpan: 2 },
  { label: "Median", value: "38 ms", text: "From request to first byte." },
  { label: "Regions", value: "14", text: "Pick one or let us choose." },
  { label: "Deploys", value: "1,260", text: "A day. Each one can be rolled back." },
  { label: "Incidents", value: "0", text: "Open now. The last closed on 3 March." },
  { label: "Requests", value: "4.1 bn", text: "A month. Counted, never sampled, and yours to export.", colSpan: 2 },
];

export default function BentoGridFlat() {
  return (
    <BentoGrid look="flat" columns={4} fullAt="md" className="max-w-2xl [--bento-row:--spacing(36)]">
      {facts.map((fact, i) => (
        <BentoCell key={fact.label} colSpan={fact.colSpan} render={<a href="#status" />}>
          <BentoContent className="flex-1">
            <BentoLabel className="flex justify-between">
              <span>
                {String(i + 1).padStart(2, "0")} {fact.label}
              </span>
              <ArrowUpRightIcon
                aria-hidden
                className="size-3.5 transition-transform group-hover/bento-cell:translate-x-0.5 group-hover/bento-cell:-translate-y-0.5 motion-reduce:transition-none"
              />
            </BentoLabel>
            <p className="mt-auto text-3xl font-semibold tracking-tight tabular-nums">{fact.value}</p>
            <BentoText>{fact.text}</BentoText>
          </BentoContent>
        </BentoCell>
      ))}
    </BentoGrid>
  );
}
