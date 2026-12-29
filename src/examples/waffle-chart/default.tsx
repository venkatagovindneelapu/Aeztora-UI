import { Tray, TrayAction, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";
import { WaffleChart } from "@/components/ui/waffle-chart";

export default function WaffleChartDemo() {
  return (
    <Tray className="w-full max-w-xl">
      <TrayHeader>
        <TrayTitle>What the allotments grow</TrayTitle>
        <TrayAction className="text-xs text-muted-foreground">1,200 beds</TrayAction>
      </TrayHeader>
      <TraySheet className="py-4">
        <WaffleChart
          label="Beds by crop"
          data={[
            { name: "Vegetables", value: 516 },
            { name: "Flowers", value: 264 },
            { name: "Fruit", value: 204 },
            { name: "Herbs", value: 96 },
          ]}
          total={1200}
          restLabel="Empty"
          footer="1 square is 12 beds"
        />
      </TraySheet>
    </Tray>
  );
}
