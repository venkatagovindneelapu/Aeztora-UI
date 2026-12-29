"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { FloatingInput } from "@/components/ui/floating-input";

export default function FloatingInputDemo() {
  const [booked, setBooked] = React.useState(false);

  return (
    <form
      className="grid w-full max-w-sm gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setBooked(true);
      }}
    >
      <div className="grid gap-1">
        <h3 className="font-heading text-lg font-semibold tracking-tight">Who is coming to supper?</h3>
        <p className="text-sm text-muted-foreground">Long table, Friday 15 January, seven o&apos;clock</p>
      </div>
      <FloatingInput label="Full name" name="name" autoComplete="off" defaultValue="Ingrid Solheim" required />
      <FloatingInput label="Email" name="email" type="email" autoComplete="off" placeholder="you@home.com" required />
      <div className="grid grid-cols-[1fr_7rem] gap-3">
        <FloatingInput label="Anything you don't eat" name="diet" autoComplete="off" />
        <FloatingInput label="Guests" name="guests" type="number" min={1} max={8} defaultValue={2} />
      </div>
      <Button type="submit" size="lg">
        {booked ? "Two places are kept" : "Keep my place"}
      </Button>
    </form>
  );
}
