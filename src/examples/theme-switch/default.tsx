"use client";

import * as React from "react";
import { ThemeSwitch, type ThemeName } from "@/components/ui/theme-switch";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { samplePhoto } from "@/lib/sample-photos";
import { cn } from "@/lib/utils";

const watch = (tell: () => void) => {
  const changes = new MutationObserver(tell);
  changes.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => changes.disconnect();
};
const pageTheme = (): ThemeName => (document.documentElement.classList.contains("dark") ? "dark" : "light");

/** The same page twice: once in the colours of this site, once turned over. A real site only changes one class. */
function ReadingPage({ turned }: { turned?: boolean }) {
  return (
    <div className={cn("flex h-full gap-4 p-4", turned ? "bg-foreground text-background" : "bg-card text-card-foreground")}>
      {/* Sample photo. Put your own in its place. */}
      <img src={samplePhoto("lighthouse-night")} alt="" className="w-24 shrink-0 object-cover sm:w-32" />
      <div className="min-w-0">
        <p className="font-mono text-[0.6875rem] tracking-wider uppercase opacity-70">Chapter 4</p>
        <p className="mt-1.5 pr-8 font-heading text-lg leading-tight font-semibold text-balance">The lamp room</p>
        <p className="mt-2 text-sm leading-relaxed text-pretty opacity-80">
          She climbed the last eleven steps in the dark and counted them, as her father had.
        </p>
        <p className="mt-3 text-xs tabular-nums opacity-70">Page 61 of 208</p>
      </div>
    </div>
  );
}

export default function ThemeSwitchDemo() {
  const page = React.useSyncExternalStore(watch, pageTheme, () => "dark" as const);
  const [turned, setTurned] = React.useState(false);
  const reduceMotion = useReducedMotion();
  const theme = turned ? (page === "dark" ? "light" : "dark") : page;

  return (
    <div className="relative w-full max-w-sm overflow-hidden rounded-xl shadow-raised ring-1 ring-foreground/10">
      <ReadingPage />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          clipPath: `circle(${turned ? "150%" : "0%"} at calc(100% - 28px) 28px)`,
          transition: reduceMotion ? "none" : "clip-path 600ms cubic-bezier(0.32, 0.72, 0, 1)",
        }}
      >
        <ReadingPage turned />
      </div>
      <ThemeSwitch
        className={cn(
          "absolute top-3 right-3",
          turned && "border-background/20 bg-transparent text-background hover:bg-background/10 dark:bg-transparent dark:hover:bg-background/10"
        )}
        value={theme}
        onValueChange={(next) => setTurned(next !== page)}
      />
    </div>
  );
}
