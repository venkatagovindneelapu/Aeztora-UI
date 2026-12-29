import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const invoices = [
  { id: "INV-2081", client: "Northwind Studio", due: "Dec 04", status: "Paid", amount: "$1,250.00" },
  { id: "INV-2082", client: "Harbor & Pine", due: "Dec 09", status: "Pending", amount: "$640.00" },
  { id: "INV-2083", client: "Fieldnote Labs", due: "Dec 11", status: "Paid", amount: "$3,480.00" },
  { id: "INV-2084", client: "Osprey Books", due: "Dec 18", status: "Overdue", amount: "$92.50" },
];

export default function TableDemo() {
  return (
    <Table>
      <TableCaption>Invoices due in December.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Client</TableHead>
          <TableHead>Due</TableHead>
          <TableHead>Status</TableHead>
          <TableHead numeric>Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableCell className="font-medium">{invoice.id}</TableCell>
            <TableCell>{invoice.client}</TableCell>
            <TableCell className="text-muted-foreground">{invoice.due}</TableCell>
            <TableCell>
              <Badge variant={invoice.status === "Overdue" ? "destructive" : "secondary"}>{invoice.status}</Badge>
            </TableCell>
            <TableCell numeric>{invoice.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
