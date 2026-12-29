"use client";

import * as React from "react";
import { FaceScale } from "@/components/ui/face-scale";
import { Tray, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

const steps = [
  { value: "1", label: "Lost" },
  { value: "2", label: "Unsure" },
  { value: "3", label: "Okay" },
  { value: "4", label: "Clear" },
  { value: "5", label: "Easy" },
];
const replies = ["Thank you. Tell us where you got stuck and we fix it.", "Thank you. We read every answer.", "Good to hear. See you next time."];

export default function FaceScaleRow() {
  const [answer, setAnswer] = React.useState("2");

  return (
    <Tray className="w-full max-w-md">
      <TrayHeader>
        <TrayTitle id="face-guide">Was this guide easy to follow?</TrayTitle>
      </TrayHeader>
      <TraySheet className="px-2 pt-2 pb-0">
        <FaceScale variant="row" steps={steps} value={answer} onValueChange={setAnswer} aria-labelledby="face-guide" />
        <p aria-live="polite" className="border-t px-2 py-2.5 text-sm text-muted-foreground">
          {replies[Number(answer) < 3 ? 0 : Number(answer) === 3 ? 1 : 2]}
        </p>
      </TraySheet>
    </Tray>
  );
}
