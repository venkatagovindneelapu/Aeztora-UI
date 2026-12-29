import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const orders = {
  Open: ["Oak bench, 180 cm", "Two bar stools", "Kitchen shelf, left side"],
  Shipped: ["Bedside table"],
  Returned: [],
};

export default function TabsLine() {
  return (
    <Tabs defaultValue="Open" className="w-full max-w-lg gap-0">
      <TabsList variant="line" className="w-full border-b">
        {Object.entries(orders).map(([name, list]) => (
          <TabsTrigger key={name} value={name} className="flex-none">
            {name}
            <span className="text-xs font-normal text-muted-foreground tabular-nums">{list.length}</span>
          </TabsTrigger>
        ))}
      </TabsList>
      {Object.entries(orders).map(([name, list]) => (
        <TabsContent key={name} value={name} className="min-h-34">
          {list.length ? (
            <ul className="divide-y">
              {list.map((order) => (
                <li key={order} className="px-2 py-3">{order}</li>
              ))}
            </ul>
          ) : (
            <p className="px-2 py-3 text-muted-foreground">No returns this month.</p>
          )}
        </TabsContent>
      ))}
    </Tabs>
  );
}
