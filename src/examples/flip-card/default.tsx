"use client";

import { RotateCwIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { FlipCard, FlipCardBack, FlipCardFront, FlipCardTrigger } from "@/components/ui/flip-card";
import { facePhoto } from "@/lib/sample-photos";

const loans = [
  { title: "The Salt Road", due: "9 March" },
  { title: "Knots and Splices", due: "9 March" },
  { title: "A Year of Bread", due: "16 March" },
];

// Bar widths of the member number, in units of the drawing.
const bars = [3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 1, 2, 3, 1, 1, 2, 1, 3, 2, 1, 1, 1, 2, 3, 1, 2, 1, 1, 3];

export default function FlipCardDemo() {
  return (
    <FlipCard className="max-w-sm">
      <FlipCardFront className="grid grid-cols-[2fr_3fr] p-1.5">
        {/* Sample photo. Put your own in its place. */}
        <img src={facePhoto("Imogen")} alt="" className="absolute inset-y-1.5 left-1.5 h-[calc(100%-0.75rem)] w-[calc(40%-0.6rem)] rounded-lg object-cover" />
        <div className="col-start-2 flex flex-col gap-5 p-3.5">
          <div className="flex items-start justify-between gap-2">
            <p className="font-heading leading-tight font-semibold">Brannock<br />Library</p>
            <Turn>Loans</Turn>
          </div>
          <div className="mt-auto">
            <p className="font-heading text-2xl leading-none font-semibold tracking-tight text-balance">Imogen Farrow</p>
            <p className="mt-1.5 text-muted-foreground">Member since 2019</p>
          </div>
          <p className="border-t pt-2.5 font-mono text-xs tracking-widest text-muted-foreground tabular-nums">4471 0926 318</p>
        </div>
      </FlipCardFront>
      <FlipCardBack className="gap-3 p-5">
        <div className="flex items-start justify-between gap-4">
          <p className="font-heading text-base font-semibold">3 books at home</p>
          <Turn>Card</Turn>
        </div>
        <ul className="divide-y border-y">
          {loans.map((loan) => (
            <li key={loan.title} className="flex justify-between gap-4 py-1.5">
              <span className="truncate font-medium">{loan.title}</span>
              <span className="shrink-0 text-muted-foreground tabular-nums">{loan.due}</span>
            </li>
          ))}
        </ul>
        <div role="img" aria-label="Barcode of member 4471 0926 318" className="mt-auto flex h-8 gap-0.5">
          {bars.map((width, i) => (
            <span key={i} className="bg-foreground" style={{ flex: width }} />
          ))}
        </div>
      </FlipCardBack>
    </FlipCard>
  );
}

function Turn({ children }: { children: string }) {
  return (
    <FlipCardTrigger className={buttonVariants({ variant: "outline", size: "sm" })}>
      <RotateCwIcon data-icon="inline-start" />
      {children}
    </FlipCardTrigger>
  );
}
