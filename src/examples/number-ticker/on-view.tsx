import { NumberTicker } from "@/components/ui/number-ticker";

const facts = [
  { value: 38, label: "countries served", format: undefined },
  { value: 0.9998, label: "uptime last year", format: { style: "percent", maximumFractionDigits: 2 } },
  { value: 4100000, label: "parcels tracked", format: { notation: "compact" } },
] as const;

export default function NumberTickerOnView() {
  return (
    <dl className="grid w-full max-w-xl gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x">
      {facts.map((fact) => (
        <div key={fact.label} className="flex flex-col-reverse gap-1 sm:px-6 sm:first:pl-0">
          <dt className="text-sm text-muted-foreground">{fact.label}</dt>
          <dd className="text-3xl font-semibold tracking-tight">
            <NumberTicker value={fact.value} from={0} format={fact.format} duration={1} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
