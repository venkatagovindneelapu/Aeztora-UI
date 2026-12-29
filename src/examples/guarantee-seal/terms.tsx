"use client";

import { Button } from "@/components/ui/button";
import { GuaranteeSeal, GuaranteeSealValue } from "@/components/ui/guarantee-seal";

export default function GuaranteeSealTerms() {
  return (
    <div className="grid w-full max-w-lg items-center gap-6 rounded-xl bg-card p-5 shadow-raised ring-1 ring-foreground/10 sm:grid-cols-[auto_1fr] sm:p-6">
      <GuaranteeSeal size={136} text="Sleep on it" repeat={3} label="100 nights to try the mattress" className="text-xs">
        <GuaranteeSealValue unit="nights">100</GuaranteeSealValue>
      </GuaranteeSeal>
      <div>
        <h3 className="font-heading text-lg font-semibold tracking-tight">Try it for a hundred nights</h3>
        <p className="mt-1.5 text-sm text-pretty text-muted-foreground">
          If you sleep worse, we pick the mattress up and pay back the full $890, delivery included.
        </p>
        <Button variant="outline" className="mt-4">
          Read the terms
        </Button>
      </div>
    </div>
  );
}
