"use client";

import * as React from "react";
import { ChevronDownIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Field, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";

const symbols: Record<string, string> = { USD: "$", EUR: "€", GBP: "£" };

export default function InputGroupWithMenu() {
  const [currency, setCurrency] = React.useState("EUR");

  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="budget">Monthly budget</FieldLabel>
      <InputGroup>
        <InputGroupInput id="budget" inputMode="decimal" defaultValue="2,400" className="tabular-nums" />
        <InputGroupAddon>{symbols[currency]}</InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <DropdownMenu>
            <DropdownMenuTrigger render={<InputGroupButton aria-label={`Currency: ${currency}`} />}>
              {currency}
              <ChevronDownIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={8} alignOffset={-4} className="min-w-24">
              <DropdownMenuRadioGroup value={currency} onValueChange={setCurrency}>
                {Object.keys(symbols).map((code) => (
                  <DropdownMenuRadioItem key={code} value={code}>
                    {code}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}
