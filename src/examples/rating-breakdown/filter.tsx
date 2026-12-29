"use client";

import * as React from "react";
import { RatingBreakdown } from "@/components/ui/rating-breakdown";

// Sample reviews of a made-up kettle.
const reviews = [
  { stars: 5, title: "Pours like a pen writes", by: "Yusuf A." },
  { stars: 5, title: "Quiet enough for a sleeping baby", by: "Carys W." },
  { stars: 4, title: "Lovely, the lid runs hot", by: "Petra N." },
  { stars: 5, title: "Third year, no limescale", by: "Owen T." },
  { stars: 3, title: "Good kettle, short cable", by: "Lien V." },
  { stars: 1, title: "Arrived with a dent", by: "Mattis K." },
];

export default function RatingBreakdownFilterDemo() {
  const [stars, setStars] = React.useState<number | null>(null);
  const shown = reviews.filter((review) => stars === null || review.stars === stars);
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <RatingBreakdown counts={[1, 0, 1, 1, 3]} value={stars} onValueChange={setStars} />
      <ul className="min-h-60 divide-y border-y">
        {shown.map((review) => (
          <li key={review.title} className="flex h-10 items-center gap-3 text-sm">
            <span className="w-6 font-mono text-xs text-muted-foreground">{review.stars}.0</span>
            <span className="min-w-0 flex-1 truncate font-medium">{review.title}</span>
            <span className="text-muted-foreground">{review.by}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
