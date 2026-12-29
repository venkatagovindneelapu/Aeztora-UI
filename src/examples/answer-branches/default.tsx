"use client";

import * as React from "react";
import { RefreshCwIcon } from "lucide-react";
import { AnswerBranches } from "@/components/ui/answer-branches";
import { Button } from "@/components/ui/button";

const answers = [
  { id: "1", label: "First answer", time: "10:12", content: "Boil the eggs for seven minutes, cool them in cold water and peel them under the tap. The yolk stays soft in the middle and the white is firm." },
  { id: "2", label: "Shorter", time: "10:13", content: "Seven minutes in boiling water, then straight into cold." },
  { id: "3", label: "For six people", time: "10:15", content: "Use a wide pan so twelve eggs lie side by side. Lower them in with a spoon, wait eight minutes, and cool them in the sink with ice." },
  { id: "4", label: "With a reason", time: "10:18", content: "Seven minutes. The white sets at 62 degrees and the yolk at 68, so a short, hot boil firms the outside before the middle gets there." },
  { id: "5", label: "From the fridge", time: "10:21", content: "Eight minutes instead of seven when the eggs come straight from the fridge. Prick the round end first and they will not crack." },
];

export default function AnswerBranchesDemo() {
  const [count, setCount] = React.useState(4);
  const [value, setValue] = React.useState("3");

  return (
    // The room at the sides is for the edges of the other versions.
    <div className="w-full max-w-md px-5">
      <AnswerBranches
        branches={answers.slice(0, count)}
        value={value}
        onValueChange={setValue}
        actions={
          <Button
            variant="ghost"
            disabled={count === answers.length}
            onClick={() => {
              setCount(count + 1);
              setValue(answers[count].id);
            }}
          >
            <RefreshCwIcon data-icon="inline-start" />
            Try again
          </Button>
        }
      />
    </div>
  );
}
