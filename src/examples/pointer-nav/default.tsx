"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { PointerNav, PointerNavItem } from "@/components/ui/pointer-nav";
import { samplePhoto } from "@/lib/sample-photos";

// Sample photos. Put your own in their place.
const pages = [
  { id: "studio", name: "Studio", photo: "workshop", alt: "Hands shaping a pot on the wheel", line: "Two wheels, one kiln, open since 2014" },
  { id: "pots", name: "Pots", photo: "speckled-mug", alt: "A speckled stoneware cup", line: "Forty shapes, fired twice" },
  { id: "classes", name: "Classes", photo: "brush", alt: "Two wide brushes on a wooden table", line: "Next free place: Thursday at 18:30" },
  { id: "visit", name: "Visit", photo: "street", alt: "A cobbled street with plants by the doors", line: "Oude Gracht 41, second door" },
];

export default function PointerNavDemo() {
  const [page, setPage] = React.useState("pots");
  const open = pages.find((item) => item.id === page)!;

  return (
    <div className="w-full max-w-md overflow-hidden rounded-xl bg-card shadow-raised ring-1 ring-foreground/10">
      <div className="flex h-12 items-center justify-between gap-2 border-b pr-2 pl-4">
        <span className="font-heading font-semibold tracking-tight max-sm:sr-only">Ostra</span>
        <PointerNav value={page} onValueChange={setPage} aria-label="Ostra ceramics" className="max-sm:-ml-2">
          {pages.map((item) => (
            <PointerNavItem key={item.id} value={item.id} render={<button type="button" />} className="max-sm:px-2.5">
              {item.name}
            </PointerNavItem>
          ))}
        </PointerNav>
      </div>
      <div className="relative aspect-[2/1] overflow-hidden bg-muted">
        <AnimatePresence initial={false}>
          <motion.img
            key={open.id}
            src={samplePhoto(open.photo)}
            alt={open.alt}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0 size-full object-cover"
          />
        </AnimatePresence>
      </div>
      <p aria-live="polite" className="px-4 py-3 text-sm text-muted-foreground">
        {open.line}
      </p>
    </div>
  );
}
