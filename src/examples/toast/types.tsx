"use client";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

const messages = [
  { label: "Success", type: "success", title: "Invoice sent to Bakkerij De Molen" },
  { label: "Info", type: "info", title: "A new version is ready", description: "Reload the page when it suits you." },
  { label: "Warning", type: "warning", title: "Storage is almost full", description: "You have 1.2 GB left of 50 GB." },
  { label: "Error", type: "error", title: "The upload stopped", description: "Check your connection and try again." },
];

export default function ToastTypes() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {messages.map(({ label, ...message }) => (
        <Button key={label} variant="outline" onClick={() => toast.add(message)}>
          {label}
        </Button>
      ))}
    </div>
  );
}
