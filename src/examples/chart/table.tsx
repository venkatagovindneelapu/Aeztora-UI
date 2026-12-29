import { ChartTable } from "@/components/ui/chart";

export default function ChartTableDemo() {
  return (
    <ChartTable
      caption="Orders and returns per quarter"
      columns={["Quarter", "Orders", "Returns"]}
      rows={[
        { name: "Q1", values: ["4,120", "186"] },
        { name: "Q2", values: ["4,870", "203"] },
        { name: "Q3", values: ["5,310", "171"] },
        { name: "Q4", values: [null, null] },
      ]}
      className="max-w-sm"
    />
  );
}
