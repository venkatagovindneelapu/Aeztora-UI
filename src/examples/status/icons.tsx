import { CircleCheckIcon, CircleDashedIcon, CirclePauseIcon, CircleXIcon } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { Status } from "@/components/ui/status";

const runs = [
  { branch: "fix/invoice-totals", age: "now", status: <Status variant="brand" icon={<Spinner />}>Building</Status> },
  { branch: "main", age: "12 min", status: <Status variant="success" icon={<CircleCheckIcon />}>Ready</Status> },
  { branch: "feat/bulk-export", age: "1 hr", status: <Status variant="destructive" icon={<CircleXIcon />}>Failed</Status> },
  { branch: "chore/upgrade-node", age: "3 hr", status: <Status variant="warning" icon={<CirclePauseIcon />}>Paused</Status> },
  { branch: "docs/changelog", age: "1 day", status: <Status icon={<CircleDashedIcon />}>Skipped</Status> },
];

export default function StatusIcons() {
  return (
    <ul className="w-full max-w-md divide-y rounded-lg border bg-card text-sm shadow-raised">
      {runs.map((run) => (
        <li key={run.branch} className="flex items-center gap-4 px-3 py-2.5">
          <span className="w-24 shrink-0">{run.status}</span>
          <span className="min-w-0 flex-1 truncate font-mono text-xs">{run.branch}</span>
          <span className="text-xs text-muted-foreground">{run.age}</span>
        </li>
      ))}
    </ul>
  );
}
