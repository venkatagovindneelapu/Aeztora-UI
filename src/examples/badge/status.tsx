import { Badge } from "@/components/ui/badge";
import { Tray, TraySheet } from "@/components/ui/tray";

const deploys = [
  { branch: "main", status: "Live", dot: "success", time: "2 min ago" },
  { branch: "fix/invoice-totals", status: "Building", dot: "warning", time: "9 min ago" },
  { branch: "feat/team-roles", status: "Failed", dot: "destructive", time: "1 h ago" },
  { branch: "chore/update-icons", status: "Stopped", dot: "muted", time: "Yesterday" },
] as const;

export default function BadgeStatus() {
  return (
    <Tray className="w-full max-w-md">
      <TraySheet className="p-0">
        <ul className="divide-y">
          {deploys.map((deploy) => (
            <li key={deploy.branch} className="flex h-10 items-center gap-2 px-3">
              <span className="min-w-0 flex-1 truncate font-medium">{deploy.branch}</span>
              <span className="w-20 shrink-0">
                <Badge variant="outline" dot={deploy.dot}>
                  {deploy.status}
                </Badge>
              </span>
              <span className="w-16 shrink-0 text-right text-xs text-muted-foreground tabular-nums">{deploy.time}</span>
            </li>
          ))}
        </ul>
      </TraySheet>
    </Tray>
  );
}
