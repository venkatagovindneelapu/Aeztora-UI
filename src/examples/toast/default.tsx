"use client";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export default function ToastDemo() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.add({
          title: "Interview booked",
          description: "Thursday 12 November, 10:30 with Noor Aziz",
        })
      }
    >
      Book interview
    </Button>
  );
}
