import * as React from "react";
import { Separator } from "@/components/ui/separator";

const details = [
  { term: "Plan", value: "Team, billed yearly" },
  { term: "Seats", value: "14 of 20 used" },
  { term: "Next invoice", value: "3 February" },
];

export default function SeparatorList() {
  return (
    <dl className="flex w-full max-w-sm flex-col gap-2.5 text-sm">
      {details.map((detail, index) => (
        <React.Fragment key={detail.term}>
          {index > 0 ? <Separator /> : null}
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{detail.term}</dt>
            <dd className="tabular-nums">{detail.value}</dd>
          </div>
        </React.Fragment>
      ))}
    </dl>
  );
}
