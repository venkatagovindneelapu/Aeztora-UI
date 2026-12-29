import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const requests = Array.from({ length: 24 }, (_, index) => ({
  time: `09:${String(41 - index).padStart(2, "0")}:${String((index * 37) % 60).padStart(2, "0")}`,
  method: ["GET", "GET", "POST", "GET", "PATCH", "DELETE"][index % 6],
  path: ["/v1/orders", "/v1/customers/cus_84", "/v1/orders", "/v1/health", "/v1/orders/ord_912", "/v1/sessions/ses_3"][index % 6],
  status: index === 4 ? 500 : [200, 200, 201, 200, 200, 204][index % 6],
  duration: `${18 + ((index * 53) % 240)} ms`,
}));

export default function TableSticky() {
  return (
    <Table variant="tray" density="compact" stickyHeader containerClassName="max-h-72">
      <TableHeader>
        <TableRow>
          <TableHead>Time</TableHead>
          <TableHead>Method</TableHead>
          <TableHead>Path</TableHead>
          <TableHead numeric>Status</TableHead>
          <TableHead numeric>Duration</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody className="font-mono text-xs">
        {requests.map((request) => (
          <TableRow key={request.time}>
            <TableCell className="text-muted-foreground">{request.time}</TableCell>
            <TableCell>{request.method}</TableCell>
            <TableCell>{request.path}</TableCell>
            <TableCell numeric className={request.status >= 500 ? "text-destructive" : undefined}>
              {request.status}
            </TableCell>
            <TableCell numeric>{request.duration}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
