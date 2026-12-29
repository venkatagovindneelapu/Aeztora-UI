import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ValueNote } from "@/components/ui/value-note";

const tanks = [
  { name: "Tank A, trout", heat: 11.8, oxygen: 9.1 },
  { name: "Tank B, trout", heat: 14.6, oxygen: 7.2, why: "The cooling pump was off from 02:10 to 05:45." },
  { name: "Tank C, char", heat: 11.2, oxygen: 9.4 },
  { name: "Tank D, salmon", heat: 12.1, oxygen: 6.4, why: "The air stone is due for cleaning." },
];

export default function ValueNoteTableDemo() {
  return (
    <div className="w-full max-w-md overflow-hidden rounded-xl bg-card shadow-raised ring-1 ring-foreground/10">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>This morning</TableHead>
            <TableHead className="text-right">Water</TableHead>
            <TableHead className="text-right">Oxygen</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tanks.map((tank) => (
            <TableRow key={tank.name}>
              <TableCell>{tank.name}</TableCell>
              <TableCell className="text-right">
                <ValueNote label={`${tank.name}, water`} value={tank.heat} normal={[10, 13]} format={{ style: "unit", unit: "celsius" }}>
                  {tank.why}
                </ValueNote>
              </TableCell>
              <TableCell className="text-right">
                <ValueNote label={`${tank.name}, oxygen`} value={tank.oxygen} normal={[7, 11]} format={{ minimumFractionDigits: 1 }}>
                  {tank.why}
                </ValueNote>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
