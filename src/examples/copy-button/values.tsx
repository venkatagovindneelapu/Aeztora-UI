import { CopyButton } from "@/components/ui/copy-button";
import { Tray, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

const details = [
  { label: "Account name", value: "North Studio Ltd" },
  { label: "Reference", value: "INV-20418" },
  { label: "Amount", value: "1,240.00" },
];

export default function CopyButtonValues() {
  return (
    <Tray className="w-full max-w-sm">
      <TrayHeader>
        <TrayTitle>Bank transfer</TrayTitle>
      </TrayHeader>
      <TraySheet className="p-0">
        <dl className="divide-y">
          {details.map(({ label, value }) => (
            <div key={label} className="flex h-11 items-center gap-2 pr-2 pl-3">
              <dt className="w-28 shrink-0 text-muted-foreground">{label}</dt>
              <dd className="min-w-0 flex-1 truncate font-medium tabular-nums">{value}</dd>
              <CopyButton
                value={value}
                size="icon-sm"
                aria-label={`Copy ${label.toLowerCase()}`}
                className="text-muted-foreground"
              />
            </div>
          ))}
        </dl>
      </TraySheet>
    </Tray>
  );
}
