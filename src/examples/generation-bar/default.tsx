"use client";

import * as React from "react";
import { GenerationBar, type GenerationState } from "@/components/ui/generation-bar";

const words =
  "The first ferry leaves Oban at 07:25 and takes 46 minutes. Stand on the left for the lighthouse, about twenty minutes in. On the island, the blue bus waits at the pier and goes to Tobermory without stopping. Have lunch at the harbour, then walk the forest path to the waterfall and back, which takes an hour and a half. The last boat is at 18:55 and it does not wait.".split(" ");

export default function GenerationBarDemo() {
  const [count, setCount] = React.useState(24);
  const [state, setState] = React.useState<GenerationState>("writing");

  React.useEffect(() => {
    if (state !== "writing") return;
    const timer = setTimeout(() => (count >= words.length ? setState("limit") : setCount(count + 1)), 180);
    return () => clearTimeout(timer);
  }, [state, count]);

  function restart() {
    setCount(1);
    setState("writing");
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <p className="h-28 overflow-hidden text-sm/7">{words.slice(Math.max(0, count - 44), count).join(" ")}</p>
      <GenerationBar
        state={state}
        count={count}
        onStop={() => setState("stopped")}
        onContinue={() => (count >= words.length ? restart() : setState("writing"))}
        onRestart={restart}
      />
    </div>
  );
}
