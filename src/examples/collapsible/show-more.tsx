"use client";

import * as React from "react";
import { ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const steps = ["Soak the beans overnight", "Fry the onion and garlic for 8 minutes", "Add the beans, stock and bay leaves"];
const rest = ["Simmer for 50 minutes with the lid half on", "Stir in the greens and the lemon juice"];

function Step({ number, text }: { number: number; text: string }) {
  return (
    <p className="flex gap-3 py-1.5">
      <span className="w-3 text-muted-foreground tabular-nums">{number}</span>
      {text}
    </p>
  );
}

export default function CollapsibleShowMore() {
  const [open, setOpen] = React.useState(false);

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>White bean stew</CardTitle>
      </CardHeader>
      <CardContent>
        <Collapsible open={open} onOpenChange={setOpen}>
          {steps.map((step, index) => (
            <Step key={step} number={index + 1} text={step} />
          ))}
          <CollapsibleContent>
            {rest.map((step, index) => (
              <Step key={step} number={steps.length + index + 1} text={step} />
            ))}
          </CollapsibleContent>
          <CollapsibleTrigger render={<Button variant="outline" size="sm" className="mt-3 w-full" />}>
            {open ? "Show fewer steps" : `Show ${rest.length} more steps`}
            <ChevronDownIcon
              data-icon="inline-end"
              className="transition-transform duration-200 in-data-panel-open:rotate-180 motion-reduce:transition-none"
            />
          </CollapsibleTrigger>
        </Collapsible>
      </CardContent>
    </Card>
  );
}
