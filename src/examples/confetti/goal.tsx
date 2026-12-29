"use client";

import * as React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Confetti } from "@/components/ui/confetti";

const jobs = ["Clay wedged", "Forty mugs thrown", "Handles on", "First firing"];

export default function ConfettiGoal() {
  const [done, setDone] = React.useState<string[]>(jobs.slice(0, 3));
  const full = done.length === jobs.length;

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Confetti fire={full} spread="up" count={34} distance={110} className="w-full pt-6">
        <div className="flex items-end justify-between">
          <h3 className="font-heading text-2xl font-semibold tracking-tight">{full ? "Batch 31 is done" : "Batch 31"}</h3>
          <p aria-live="polite" className="font-heading text-2xl font-semibold tracking-tight tabular-nums">{done.length}/{jobs.length}</p>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-1">
          {jobs.map((job, index) => (
            <span key={job} className="h-2 bg-foreground/10"><span className={index < done.length ? "block h-full origin-left bg-foreground transition-transform duration-300 motion-reduce:transition-none" : "block h-full origin-left scale-x-0 bg-foreground transition-transform duration-300 motion-reduce:transition-none"} /></span>
          ))}
        </div>
      </Confetti>
      <ul className="divide-y border-y text-sm">
        {jobs.map((job) => (
          <li key={job}>
            <label className="flex cursor-pointer items-center gap-3 py-2.5">
              <Checkbox checked={done.includes(job)} onCheckedChange={(on) => setDone(on ? [...done, job] : done.filter((one) => one !== job))} />
              {job}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
