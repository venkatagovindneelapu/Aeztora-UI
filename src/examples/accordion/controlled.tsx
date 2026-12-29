"use client";

import * as React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const sections = [
  { id: "parking", title: "Parking", text: "Two hours free behind the library. After that it is $2 an hour." },
  { id: "bags", title: "Bags and coats", text: "Lockers by the entrance take a $1 coin and give it back." },
  { id: "photos", title: "Taking photos", text: "Fine everywhere except the print room. Please turn the flash off." },
];

export default function AccordionControlled() {
  const [open, setOpen] = React.useState<string[]>([]);
  const allOpen = open.length === sections.length;

  return (
    <div className="w-full max-w-md">
      <div className="flex items-center justify-between border-b pb-2">
        <h3 className="text-sm font-medium">Before you visit</h3>
        <Button
          variant="ghost"
          size="sm"
          className="-mr-2.5"
          onClick={() => setOpen(allOpen ? [] : sections.map((section) => section.id))}
        >
          {allOpen ? "Close all" : "Open all"}
        </Button>
      </div>
      <Accordion multiple value={open} onValueChange={setOpen}>
        {sections.map((section) => (
          <AccordionItem key={section.id} value={section.id}>
            <AccordionTrigger>{section.title}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{section.text}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
