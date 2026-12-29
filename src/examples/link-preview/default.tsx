"use client";

import * as React from "react";
import { LinkPreview } from "@/components/ui/link-preview";
import { samplePhoto } from "@/lib/sample-photos";

export default function LinkPreviewDemo() {
  const [shown, setShown] = React.useState(true);

  return (
    <div className="flex w-full max-w-80 flex-col gap-1.5 text-sm">
      <p className="w-fit rounded-xl bg-secondary px-3 py-2 leading-5.5">
        This is the walk I told you about.{" "}
        <a href="https://saltmarshwalks.example/thornham" className="font-medium underline underline-offset-3">
          saltmarshwalks.example
        </a>
      </p>
      {shown ? (
        // Sample photo. Put your own in its place.
        <LinkPreview
          href="https://saltmarshwalks.example/thornham"
          title="Over the dunes to Thornham"
          description="Seven flat kilometres along the sea wall, a tea hut halfway, and seals at low tide if you are early."
          image={samplePhoto("beach-path")}
          imageAlt="A sandy path through tall grass to the sea"
          note="2 h 10 min"
          onRemove={() => setShown(false)}
        />
      ) : (
        <button type="button" onClick={() => setShown(true)} className="w-fit px-1 py-2 text-xs text-muted-foreground underline underline-offset-3 hover:text-foreground">
          Bring the preview back
        </button>
      )}
    </div>
  );
}
