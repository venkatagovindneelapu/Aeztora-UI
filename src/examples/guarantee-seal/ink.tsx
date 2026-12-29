"use client";

import { ShieldCheckIcon } from "lucide-react";
import { GuaranteeSeal, GuaranteeSealValue } from "@/components/ui/guarantee-seal";

export default function GuaranteeSealInk() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <GuaranteeSeal variant="ink" size={160} text="Repaired for free" label="Five year repair guarantee" className="text-sm">
        <GuaranteeSealValue unit="years">5</GuaranteeSealValue>
      </GuaranteeSeal>
      <GuaranteeSeal size={112} text="Price stays the same" label="Your price stays the same for as long as you subscribe">
        <ShieldCheckIcon className="size-7" strokeWidth={1.5} />
      </GuaranteeSeal>
    </div>
  );
}
