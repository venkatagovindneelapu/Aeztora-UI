import { ChartEmpty } from "@/components/ui/chart";
import { Button } from "@/components/ui/button";

export default function ChartEmptyDemo() {
  return (
    <ChartEmpty className="h-52 max-w-xl">
      <p>No visits in the last 7 days.</p>
      <Button variant="outline" size="sm">
        Show the last 30 days
      </Button>
    </ChartEmpty>
  );
}
