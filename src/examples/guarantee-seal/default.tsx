"use client";

import { GuaranteeSeal, GuaranteeSealValue } from "@/components/ui/guarantee-seal";

export default function GuaranteeSealDemo() {
  return (
    <GuaranteeSeal
      size={208}
      text="Money back, no questions"
      label="30 days money back guarantee, no questions asked"
      className="text-base"
    >
      <GuaranteeSealValue unit="days">30</GuaranteeSealValue>
    </GuaranteeSeal>
  );
}
