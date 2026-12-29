"use client";

import { ExportMenu, type ExportChoice, type ExportFile, type ExportRun } from "@/components/ui/export-menu";

const steps = ["Reading 1,860 orders", "Adding customers", "Adding notes", "Packing the file"];
const invoices = [
  ["1042", "Loes Hartman", "$184.00"],
  ["1041", "Bakery Olm", "$1,260.50"],
  ["1040", "Finn Doyle", "$72.90"],
];

/** Stands in for your own export. It counts up and hands back a real little file. */
async function makeFile({ format, parts }: ExportChoice, { report, signal }: ExportRun): Promise<ExportFile> {
  for (let tick = 0; tick <= 40; tick++) {
    if (signal.aborted) throw new Error("Stopped");
    report(tick / 40, steps[Math.min(steps.length - 1, Math.floor(tick / 10))]);
    await new Promise((resolve) => setTimeout(resolve, 70));
  }
  const text = ["order,customer,total", ...invoices.map((row) => row.map((cell) => `"${cell}"`).join(","))].join("\n");
  return { name: `orders.${format}`, size: `${(1.1 + parts.length * 0.4).toFixed(1)} MB`, href: `data:text/csv;charset=utf-8,${encodeURIComponent(text)}` };
}

export default function ExportMenuDemo() {
  return (
    <div className="w-full max-w-md">
      <div className="flex min-h-10 items-center">
        <ExportMenu
          onExport={makeFile}
          label="Export orders"
          formats={[
            { value: "csv", label: "CSV", detail: "For any spreadsheet" },
            { value: "xlsx", label: "Excel", detail: "Keeps the sums and the columns" },
            { value: "pdf", label: "PDF", detail: "For printing and sending" },
          ]}
          parts={[
            { value: "orders", label: "Orders", required: true },
            { value: "people", label: "Names and addresses" },
            { value: "notes", label: "Notes" },
          ]}
        />
      </div>
      <ul className="mt-3 divide-y rounded-lg bg-card text-sm shadow-raised ring-1 ring-foreground/10">
        {invoices.map(([number, name, total]) => (
          <li key={number} className="flex items-center gap-3 px-3 py-2.5 tabular-nums">
            <span className="text-muted-foreground">{number}</span>
            <span className="min-w-0 flex-1 truncate">{name}</span>
            <span className="font-medium">{total}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
