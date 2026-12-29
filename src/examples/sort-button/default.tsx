"use client";

import * as React from "react";
import { motion } from "motion/react";
import { SortButton, type SortDirection } from "@/components/ui/sort-button";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { samplePhoto } from "@/lib/sample-photos";

// Sample products and photos. Put your own in their place.
const products = [
  { name: "Stovetop kettle", photo: "kettle", price: 68 },
  { name: "Speckled mug", photo: "speckled-mug", price: 24 },
  { name: "Walnut stool", photo: "stool", price: 189 },
  { name: "Glazed bowl", photo: "bowl", price: 32 },
];

export default function SortButtonDemo() {
  const [direction, setDirection] = React.useState<SortDirection | null>("asc");
  const reduceMotion = useReducedMotion();
  const sorted = direction
    ? products.toSorted((a, b) => (direction === "asc" ? a.price - b.price : b.price - a.price))
    : products;

  return (
    <div className="w-full max-w-sm rounded-xl bg-muted p-1 ring-1 ring-foreground/5">
      <div className="flex items-center justify-between gap-2 py-1 pr-1 pl-3 text-sm">
        <h3 className="font-medium">Kitchen</h3>
        <SortButton size="sm" value={direction} onValueChange={setDirection} ascText="low to high" descText="high to low">
          Price
        </SortButton>
      </div>
      <ul className="mt-1 divide-y rounded-lg bg-card shadow-raised ring-1 ring-foreground/10">
        {sorted.map((product) => (
          <motion.li
            key={product.name}
            layout={reduceMotion ? false : "position"}
            transition={{ type: "spring", stiffness: 420, damping: 36 }}
            className="flex items-center gap-3 px-3 py-2 text-sm"
          >
            <img src={samplePhoto(product.photo)} alt="" className="size-8 rounded-md object-cover" />
            <span className="min-w-0 flex-1 truncate">{product.name}</span>
            <span className="text-muted-foreground tabular-nums">${product.price}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
