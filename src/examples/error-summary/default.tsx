"use client";

import * as React from "react";
import { ErrorSummary } from "@/components/ui/error-summary";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ErrorSummaryDemo() {
  const [boat, setBoat] = React.useState("");
  const [length, setLength] = React.useState("84");
  const [phone, setPhone] = React.useState("");

  const errors = [
    boat.trim().length < 2 && { id: "es-boat", label: "Name of the boat", message: "Fill in the name on the hull." },
    !(Number(length) > 0 && Number(length) <= 18) && { id: "es-length", label: "Length", message: "Our longest berth is 18 metres." },
    phone.replace(/\D/g, "").length < 8 && { id: "es-phone", label: "Phone", message: "Add a number with at least 8 digits." },
  ].filter((error) => error !== false);

  return (
    <div className="grid w-full max-w-md gap-4">
      <ErrorSummary errors={errors} doneTitle="All set. You can send it now." />
      <div className="grid grid-cols-[1fr_5rem] gap-3">
        <div className="grid gap-1.5">
          <Label htmlFor="es-boat">Name of the boat</Label>
          <Input id="es-boat" placeholder="Havsula" value={boat} aria-invalid={errors.some((error) => error.id === "es-boat")} onChange={(event) => setBoat(event.target.value)} />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="es-length">Length</Label>
          <Input id="es-length" inputMode="decimal" value={length} aria-invalid={errors.some((error) => error.id === "es-length")} onChange={(event) => setLength(event.target.value)} />
        </div>
        <div className="col-span-2 grid gap-1.5">
          <Label htmlFor="es-phone">Phone</Label>
          <Input id="es-phone" inputMode="tel" placeholder="+47 55 01 23 45" value={phone} aria-invalid={errors.some((error) => error.id === "es-phone")} onChange={(event) => setPhone(event.target.value)} />
        </div>
      </div>
    </div>
  );
}
