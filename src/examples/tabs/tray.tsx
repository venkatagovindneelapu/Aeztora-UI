import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tray, TraySheet } from "@/components/ui/tray";

const plans = [
  { name: "Monthly", price: "€18", note: "Billed on the 1st. Stop whenever you like." },
  { name: "Yearly", price: "€180", note: "Billed once a year. Two months free." },
  { name: "Two years", price: "€324", note: "Billed every second year. Six months free." },
];

export default function TabsInTray() {
  return (
    <Tabs defaultValue="Yearly" className="w-full max-w-xs">
      <Tray>
        <TabsList className="w-full bg-transparent p-0 *:data-[slot=tabs-indicator]:rounded-lg">
          {plans.map((plan) => (
            <TabsTrigger key={plan.name} value={plan.name} className="rounded-lg">
              {plan.name}
            </TabsTrigger>
          ))}
        </TabsList>
        {plans.map((plan) => (
          <TabsContent key={plan.name} value={plan.name} render={<TraySheet />}>
            <p className="text-2xl font-semibold tracking-tight tabular-nums">{plan.price}</p>
            <p className="mt-1 text-muted-foreground">{plan.note}</p>
          </TabsContent>
        ))}
      </Tray>
    </Tabs>
  );
}
