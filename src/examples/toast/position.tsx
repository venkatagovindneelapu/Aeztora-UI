"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { createToastManager, Toaster, type ToastPosition } from "@/components/ui/toast";

const manager = createToastManager();
const positions: { value: ToastPosition; label: string }[] = [
  { value: "top-left", label: "Top left" },
  { value: "top-center", label: "Top center" },
  { value: "top-right", label: "Top right" },
  { value: "bottom-left", label: "Bottom left" },
  { value: "bottom-center", label: "Bottom center" },
  { value: "bottom-right", label: "Bottom right" },
];

export default function ToastPositionDemo() {
  const [position, setPosition] = React.useState<ToastPosition>("top-center");

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {positions.map(({ value, label }) => (
        <Button
          key={value}
          variant="outline"
          onClick={() => {
            setPosition(value);
            manager.add({ title: "Link copied", type: "success" });
          }}
        >
          {label}
        </Button>
      ))}
      {/* Most apps have one Toaster near the root. This one is only for the example. */}
      <Toaster toastManager={manager} position={position} />
    </div>
  );
}
