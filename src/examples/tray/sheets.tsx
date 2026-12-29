import { ChevronRightIcon } from "lucide-react";
import { Tray, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

const steps = [
  { title: "Confirm your address", text: "We post a card with a code. It takes 3 to 5 days." },
  { title: "Add a second person", text: "Somebody who can sign when you are away." },
  { title: "Choose a spending limit", text: "You can raise it at any time." },
];

export default function TraySheets() {
  return (
    <Tray className="w-full max-w-md">
      <TrayHeader>
        <TrayTitle>Finish setting up</TrayTitle>
      </TrayHeader>
      {steps.map((step) => (
        <TraySheet key={step.title} render={<a href="#" />} className="flex items-center gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="font-medium">{step.title}</span>
            <span className="text-muted-foreground">{step.text}</span>
          </div>
          <ChevronRightIcon className="size-4 shrink-0 text-muted-foreground" />
        </TraySheet>
      ))}
    </Tray>
  );
}
