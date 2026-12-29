"use client";

import * as React from "react";
import { RefreshCwIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Suggestion, Suggestions } from "@/components/ui/suggestions";
import { Tray, TrayAction, TrayHeader, TrayTitle } from "@/components/ui/tray";

const sets = [
  ["Which customers stopped ordering this month?", "Compare delivery times for our three depots", "Draft a reply to the complaint from Harlow Books"],
  ["What sold best on the last bank holiday?", "List invoices that are more than 30 days late", "Turn the September returns into a short summary"],
];

export default function SuggestionsRows() {
  const [set, setSet] = React.useState(0);

  return (
    <Tray className="w-full max-w-md">
      <TrayHeader>
        <TrayTitle id="ideas">Try asking</TrayTitle>
        <TrayAction>
          <Button variant="ghost" size="icon-xs" aria-label="Show other ideas" onClick={() => setSet((set + 1) % sets.length)}>
            <RefreshCwIcon />
          </Button>
        </TrayAction>
      </TrayHeader>
      <Suggestions variant="rows" aria-labelledby="ideas">
        {sets[set].map((idea) => (
          <Suggestion key={idea}>{idea}</Suggestion>
        ))}
      </Suggestions>
    </Tray>
  );
}
