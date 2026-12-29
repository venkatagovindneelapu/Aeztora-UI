import { ArrowDownRightIcon, ArrowUpRightIcon } from "lucide-react";
import { Sparkline } from "@/components/ui/sparkline";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const regions = [
  { name: "Frankfurt", data: [58, 61, 55, 57, 52, 54, 47, 49, 43, 40], now: "40 ms", better: true },
  { name: "Virginia", data: [66, 62, 69, 64, 70, 63, 67, 61, 65, 62], now: "62 ms", better: true },
  { name: "Mumbai", data: [74, 79, 72, 83, 91, 88, 97, 109, 104, 126], now: "126 ms", better: false },
];

export default function SparklineTable() {
  return (
    <Table className="mx-auto max-w-lg">
      <TableHeader>
        <TableRow>
          <TableHead>Region</TableHead>
          <TableHead>Last 10 hours</TableHead>
          <TableHead className="text-right">Response time</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {regions.map((region) => (
          <TableRow key={region.name}>
            <TableCell className="font-medium">{region.name}</TableCell>
            <TableCell>
              <Sparkline
                label={`Response time in ${region.name}`}
                data={region.data}
                min={30}
                max={130}
                className={region.better ? "h-8 text-muted-foreground" : "h-8 text-destructive"}
              />
            </TableCell>
            <TableCell>
              <span className="flex items-center justify-end gap-1 tabular-nums">
                {region.now}
                {region.better ? (
                  <ArrowDownRightIcon aria-label="Steady or faster" className="size-3.5 text-muted-foreground" />
                ) : (
                  <ArrowUpRightIcon aria-label="Slower" className="size-3.5 text-destructive" />
                )}
              </span>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
