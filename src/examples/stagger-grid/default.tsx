"use client";

import * as React from "react";
import { StaggerGrid } from "@/components/ui/stagger-grid";
import { facePhoto } from "@/lib/sample-photos";

const crew = [
  ["Hana", "Glazes"], ["Jonas", "Kilns"], ["Greta", "Orders"], ["Kofi", "Throwing"], ["Ines", "Packing"], ["Tomas", "Clay"], ["Freya", "Shop"],
  ["Hiro", "Handles"], ["Meera", "Classes"], ["Leif", "Delivery"], ["Noor", "Design"], ["Omar", "Repairs"], ["Rosa", "Photos"], ["Dele", "Books"],
  ["Elif", "Tiles"], ["Ravi", "Tools"], ["Priya", "Trimming"], ["Otis", "Wood"], ["Ida", "Brushes"], ["Idris", "Web"], ["Lotte", "Garden"],
] as const;

export default function StaggerGridDemo() {
  const [picked, setPicked] = React.useState(10);
  const [name, job] = crew[picked] ?? crew[0];

  return (
    <div className="w-full max-w-md">
      <div className="mb-4 flex items-end justify-between gap-4">
        <h3 className="font-heading text-3xl leading-none font-semibold tracking-tight">21 pairs of hands</h3>
        <p aria-live="polite" className="shrink-0 text-right text-sm leading-tight"><span className="block font-medium">{name}</span><span className="text-muted-foreground">{job}</span></p>
      </div>
      <StaggerGrid from={picked} effect="wave" play={picked} spread={0.45} className="grid-cols-7 gap-1.5">
        {crew.map(([person, work], index) => (
          <button
            key={person}
            type="button"
            aria-label={`${person}, ${work}`}
            aria-pressed={index === picked}
            onClick={() => setPicked(index)}
            className="group aspect-square cursor-pointer overflow-hidden ring-offset-2 ring-offset-background outline-none focus-visible:ring-3 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-foreground"
          >
            {/* Sample photos. Put your own in their place. */}
            <img src={facePhoto(person)} alt="" className="size-full object-cover grayscale transition-[filter] duration-300 group-hover:grayscale-0 group-aria-pressed:grayscale-0" />
          </button>
        ))}
      </StaggerGrid>
      <p className="mt-3 text-xs text-muted-foreground">Press a face. The wave starts there.</p>
    </div>
  );
}
