"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { WishlistButton, type WishlistList } from "@/components/ui/wishlist-button";
import { samplePhoto } from "@/lib/sample-photos";

const start: WishlistList[] = [
  { id: "home", name: "New flat", count: 11, photo: samplePhoto("living-room") },
  { id: "gifts", name: "For Ottilie", count: 4, photo: samplePhoto("teapot") },
];

export default function WishlistButtonDemo() {
  const [lists, setLists] = React.useState(start);

  return (
    <div className="grid w-full max-w-md grid-cols-2 border bg-card shadow-raised">
      {/* Sample photo. Put your own in its place. */}
      <img src={samplePhoto("chair-3")} alt="A low wooden armchair with a cream cushion" className="size-full min-h-48 object-cover" />
      <div className="flex flex-col p-4">
        <p className="font-heading font-medium">Sund armchair</p>
        <p className="text-sm text-muted-foreground">Oiled ash, wool cushion</p>
        <p className="mt-2 mb-4 text-xl font-semibold tracking-tight">$640</p>
        <div className="mt-auto grid gap-2">
          <Button>Add to cart</Button>
          <WishlistButton
            product="Sund armchair"
            lists={lists}
            onCreate={(name) => {
              const id = `list-${lists.length}`;
              setLists([...lists, { id, name, count: 0 }]);
              return id;
            }}
          />
        </div>
      </div>
    </div>
  );
}
