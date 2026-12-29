import { StatusLine } from "@/components/ui/status-line";

export default function StatusLineDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4 px-2">
        <p className="font-heading text-3xl font-semibold tracking-tight">Pelican Mail</p>
        <nav aria-label="Footer" className="flex gap-4 text-sm text-muted-foreground">
          <a href="#apps" className="hover:text-foreground">Apps</a>
          <a href="#pricing" className="hover:text-foreground">Pricing</a>
          <a href="#help" className="hover:text-foreground">Help</a>
        </nav>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t pt-3">
        <StatusLine
          incident="Last incident 12 days ago"
          href="#status"
          services={[
            { name: "Sending", state: "ok", note: "99.99%" },
            { name: "Receiving", state: "ok", note: "100%" },
            { name: "Search", state: "ok", note: "99.94%" },
            { name: "Calendar sync", state: "ok", note: "99.98%" },
          ]}
        />
        <p className="px-2 text-xs text-muted-foreground">Written in Utrecht since 2014</p>
      </div>
    </div>
  );
}
