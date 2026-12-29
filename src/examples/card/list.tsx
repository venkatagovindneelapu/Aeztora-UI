import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const deliveries = [
  { id: "DL-2041", place: "Marsh Lane Bakery", time: "07:40", state: "Delivered" },
  { id: "DL-2042", place: "The Old Print Works", time: "08:15", state: "On the way" },
  { id: "DL-2043", place: "Fern & Salt", time: "09:00", state: "Loading" },
];

export default function CardList() {
  return (
    <Card className="w-full max-w-md gap-0 pb-0">
      <CardHeader className="border-b">
        <CardTitle>Morning deliveries</CardTitle>
        <CardAction>
          <Button variant="ghost" size="sm" className="-my-0.5 -mr-2.5">See all</Button>
        </CardAction>
      </CardHeader>
      <CardContent className="divide-y px-0">
        {deliveries.map((delivery) => (
          <div key={delivery.id} className="flex items-center gap-4 px-(--card-spacing) py-2.5">
            <span className="text-muted-foreground tabular-nums">{delivery.time}</span>
            <span className="min-w-0 flex-1 truncate font-medium">{delivery.place}</span>
            <span className="text-muted-foreground">{delivery.state}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
