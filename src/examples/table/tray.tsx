import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const usage = [
  { item: "Build minutes", used: "4,120", included: "6,000", cost: "$0.00" },
  { item: "Bandwidth", used: "1.24 TB", included: "1.00 TB", cost: "$9.60" },
  { item: "Function calls", used: "812,400", included: "500,000", cost: "$6.25" },
  { item: "Team seats", used: "7", included: "5", cost: "$40.00" },
];

export default function TableTray() {
  return (
    <Table variant="tray">
      <TableHeader>
        <TableRow>
          <TableHead>Usage</TableHead>
          <TableHead numeric>Used</TableHead>
          <TableHead numeric>Included</TableHead>
          <TableHead numeric>Extra cost</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {usage.map((row) => (
          <TableRow key={row.item}>
            <TableCell className="font-medium">{row.item}</TableCell>
            <TableCell numeric>{row.used}</TableCell>
            <TableCell numeric className="text-muted-foreground">{row.included}</TableCell>
            <TableCell numeric>{row.cost}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Due on January 1</TableCell>
          <TableCell numeric>$55.85</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
