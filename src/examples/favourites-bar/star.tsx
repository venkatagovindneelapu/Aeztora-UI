"use client";

import * as React from "react";
import { StarIcon } from "lucide-react";
import { FavouritesBar, type Favourite } from "@/components/ui/favourites-bar";

const recipes = [
  ["Rye bread", "18 hours"],
  ["Pickled plums", "3 weeks"],
  ["Brown butter carrots", "25 minutes"],
  ["Barley soup", "50 minutes"],
  ["Pear tart", "1 hour 20"],
];

export default function FavouritesBarStar() {
  const [saved, setSaved] = React.useState<Favourite[]>([{ id: "Rye bread", label: "Rye bread" }, { id: "Barley soup", label: "Barley soup" }]);
  const [open, setOpen] = React.useState("Rye bread");

  return (
    <div className="w-full max-w-sm">
      <FavouritesBar items={saved} onItemsChange={setSaved} value={open} onValueChange={setOpen} empty="Press a star to save a recipe" className="border-b pb-2" />
      <ul className="mt-2 text-sm">
        {recipes.map(([name, time]) => {
          const on = saved.some((item) => item.id === name);
          return (
            <li key={name} className="flex h-10 items-center gap-1 rounded-lg pr-2 hover:bg-muted">
              <button
                type="button"
                aria-pressed={on}
                aria-label={`Save ${name}`}
                onClick={() => setSaved(on ? saved.filter((item) => item.id !== name) : [...saved, { id: name, label: name }])}
                className="group flex size-9 items-center justify-center rounded-lg text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <StarIcon className="size-4 transition-transform duration-150 group-active:scale-75 group-aria-pressed:fill-warning group-aria-pressed:text-warning motion-reduce:transition-none" />
              </button>
              <span className="font-medium">{name}</span>
              <span className="ml-auto text-muted-foreground tabular-nums">{time}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
