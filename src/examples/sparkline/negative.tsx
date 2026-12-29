import { Sparkline } from "@/components/ui/sparkline";

export default function SparklineNegative() {
  return (
    <ul className="grid w-full max-w-sm gap-4 text-sm">
      <li className="flex items-center justify-between gap-4">
        Profit per month
        <Sparkline
          label="Profit per month"
          variant="bar"
          data={[6, 9, -4, 3, 12, -8, -3, 5, 11, 8, -2, 7]}
          className="w-32"
        />
      </li>
      <li className="flex items-center justify-between gap-4">
        Open incidents
        <Sparkline label="Open incidents" data={[2, 2, 2, 2, 2, 2]} showEnd className="w-32" />
      </li>
      <li className="flex items-center justify-between gap-4">
        Not measured yet
        <Sparkline label="Not measured yet" data={[]} className="w-32" />
      </li>
    </ul>
  );
}
