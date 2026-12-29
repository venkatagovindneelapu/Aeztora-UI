"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { KeyButton } from "@/components/ui/key-button";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { samplePhoto } from "@/lib/sample-photos";

// Sample photos. Put your own in their place.
const photos = [
  { file: "sail-3", alt: "A two-masted ship in front of an orange sunset", name: "Evening on the bay" },
  { file: "storm", alt: "A wave breaking over a pier with a small lighthouse", name: "The last wave" },
  { file: "low-tide", alt: "Blue boats lying on the sand at low tide", name: "Waiting for water" },
  { file: "ridge", alt: "Sun breaking over a forest ridge in the mist", name: "Six in the morning" },
];

export default function KeyButtonDemo() {
  const [at, setAt] = React.useState(0);
  const [kept, setKept] = React.useState(12);
  const [way, setWay] = React.useState(1);
  const reduceMotion = useReducedMotion();
  const photo = photos[at % photos.length];

  function answer(keep: boolean) {
    setWay(keep ? 1 : -1);
    setKept((count) => count + Number(keep));
    setAt((index) => index + 1);
  }

  return (
    <div className="w-full max-w-xs">
      <div className="relative aspect-16/10 overflow-hidden rounded-xl bg-muted shadow-raised ring-1 ring-foreground/10">
        <AnimatePresence initial={false} custom={way}>
          <motion.img
            key={at}
            src={samplePhoto(photo.file)}
            alt={photo.alt}
            custom={way}
            variants={{
              next: { scale: reduceMotion ? 1 : 1.08, opacity: 0 },
              here: { scale: 1, opacity: 1, x: 0 },
              gone: (to: number) => ({ x: reduceMotion ? 0 : `${to * 100}%`, opacity: reduceMotion ? 0 : 1, zIndex: 1 }),
            }}
            initial="next"
            animate="here"
            exit="gone"
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-0 size-full object-cover"
          />
        </AnimatePresence>
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3 text-sm">
        <p className="truncate font-medium">{photo.name}</p>
        <p className="shrink-0 text-muted-foreground tabular-nums">{kept} kept</p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <KeyButton shortcut="x" onClick={() => answer(false)}>
          Leave out
        </KeyButton>
        <KeyButton shortcut="k" variant="primary" onClick={() => answer(true)}>
          Keep it
        </KeyButton>
      </div>
    </div>
  );
}
