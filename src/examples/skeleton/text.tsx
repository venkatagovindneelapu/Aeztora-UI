"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { SkeletonText } from "@/components/ui/skeleton";

export default function SkeletonTextDemo() {
  const [loading, setLoading] = React.useState(true);

  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <article aria-busy={loading} className="text-sm text-muted-foreground">
        <h3 className="text-base font-medium text-foreground">
          {loading ? <SkeletonText className="w-44" /> : "Quiet hours are on"}
        </h3>
        {loading ? (
          <SkeletonText lines={2} />
        ) : (
          <p className="line-clamp-2">
            Messages wait until 8:00 on weekdays. People can still reach you by marking one as urgent.
          </p>
        )}
      </article>
      <Button variant="outline" size="sm" className="self-start" onClick={() => setLoading(!loading)}>
        {loading ? "Show the text" : "Show the skeleton"}
      </Button>
    </div>
  );
}
