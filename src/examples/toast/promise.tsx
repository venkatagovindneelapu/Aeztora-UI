"use client";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

/** Stands in for your request. */
function exportReport(works: boolean) {
  return new Promise<{ rows: number }>((resolve, reject) => {
    setTimeout(() => (works ? resolve({ rows: 1284 }) : reject(new Error("timeout"))), 1800);
  });
}

export default function ToastPromise() {
  function run(works: boolean) {
    toast.promise(exportReport(works), {
      loading: { title: "Making your report" },
      success: (report) => ({ title: "Report ready", description: `${report.rows} rows in orders.csv` }),
      error: () => ({ title: "The report took too long", description: "Pick a shorter period and try again." }),
    });
  }

  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button variant="outline" onClick={() => run(true)}>Export report</Button>
      <Button variant="ghost" onClick={() => run(false)}>Export that fails</Button>
    </div>
  );
}
