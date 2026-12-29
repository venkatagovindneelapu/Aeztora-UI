import { StatusLine } from "@/components/ui/status-line";

export default function StatusLineTrouble() {
  return (
    <div className="flex w-full max-w-xl flex-col divide-y border-y">
      <StatusLine
        side="bottom"
        className="my-2"
        services={[
          { name: "Card payments", state: "ok", note: "99.99%" },
          { name: "Payouts", state: "slow", note: "since 09:14" },
          { name: "Reports", state: "ok", note: "99.97%" },
        ]}
      />
      <StatusLine
        side="bottom"
        className="my-2"
        services={[
          { name: "Live map", state: "down", note: "since 07:52" },
          { name: "Text alerts", state: "down", note: "since 07:55" },
          { name: "Timetables", state: "ok", note: "100%" },
          { name: "Tickets", state: "slow", note: "since 08:10" },
        ]}
      />
      <StatusLine
        side="bottom"
        className="my-2"
        services={[
          { name: "Backups", state: "planned", note: "until 23:00" },
          { name: "Editor", state: "ok", note: "99.98%" },
        ]}
      />
    </div>
  );
}
