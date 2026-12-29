import { BellIcon, CreditCardIcon, KeyRoundIcon, UserRoundIcon, UsersRoundIcon } from "lucide-react";
import { PointerNav, PointerNavItem } from "@/components/ui/pointer-nav";

const pages = [
  { id: "profile", name: "Profile", icon: UserRoundIcon },
  { id: "team", name: "Team", icon: UsersRoundIcon, note: "14" },
  { id: "billing", name: "Billing", icon: CreditCardIcon },
  { id: "alerts", name: "Alerts", icon: BellIcon, note: "3 off" },
  { id: "keys", name: "API keys", icon: KeyRoundIcon, note: "2" },
];

export default function PointerNavVertical() {
  return (
    <PointerNav orientation="vertical" defaultValue="team" aria-label="Settings" className="w-56">
      {pages.map(({ id, name, icon: Icon, note }) => (
        <PointerNavItem key={id} value={id} href={`#${id}`}>
          <Icon />
          {name}
          {note ? <span className="ml-auto text-xs font-normal text-muted-foreground tabular-nums">{note}</span> : null}
        </PointerNavItem>
      ))}
    </PointerNav>
  );
}
