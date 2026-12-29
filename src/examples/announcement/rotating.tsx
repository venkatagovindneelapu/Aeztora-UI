"use client";

import * as React from "react";
import { useReducedMotion } from "motion/react";
import { Announcement, AnnouncementArrow, AnnouncementTag, AnnouncementText } from "@/components/ui/announcement";

const news = [
  { tag: "New", text: "Labels print from your phone", href: "#labels" },
  { tag: "Guide", text: "Pack 200 orders before lunch", href: "#guide" },
  { tag: "14 May", text: "Watch the spring release live", href: "#release" },
];

export default function AnnouncementRotating() {
  const [turn, setTurn] = React.useState(0);
  const [held, setHeld] = React.useState(false);
  const reduceMotion = useReducedMotion();
  const item = news[turn % news.length];

  React.useEffect(() => {
    if (held || reduceMotion) return;
    const timer = setInterval(() => setTurn((now) => now + 1), 3600);
    return () => clearInterval(timer);
  }, [held, reduceMotion]);

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <Announcement
        render={<a href={item.href} />}
        className="w-80"
        onPointerEnter={() => setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        <AnnouncementTag>{item.tag}</AnnouncementTag>
        <AnnouncementText>
          <span key={turn} className="truncate duration-300 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-1.5">
            {item.text}
          </span>
          <AnnouncementArrow />
        </AnnouncementText>
      </Announcement>
      <div className="flex">
        {news.map(({ tag }, index) => (
          <button
            key={tag}
            type="button"
            aria-label={`Show ${tag}`}
            aria-pressed={index === turn % news.length}
            onClick={() => setTurn(index)}
            className="group grid h-6 w-7 place-items-center rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span className="h-0.5 w-5 rounded-xs bg-foreground/15 transition-colors group-hover:bg-foreground/40 group-aria-pressed:bg-foreground" />
          </button>
        ))}
      </div>
    </div>
  );
}
