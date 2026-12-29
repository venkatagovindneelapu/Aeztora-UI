import { BoxIcon, CompassIcon, LayersIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tray, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

const teams = [
  { name: "Northwind", people: "24 people", icon: CompassIcon },
  { name: "Harbour Labs", people: "8 people", icon: LayersIcon },
  { name: "Personal", people: "Only you", icon: BoxIcon },
];

export default function AvatarSquare() {
  return (
    <Tray className="w-full max-w-72">
      <TrayHeader>
        <TrayTitle>Teams</TrayTitle>
      </TrayHeader>
      <TraySheet className="p-1">
        {teams.map((team) => (
          <div key={team.name} className="flex items-center gap-2.5 p-2">
            <Avatar shape="square">
              <AvatarFallback>
                <team.icon />
              </AvatarFallback>
            </Avatar>
            <p className="font-medium">{team.name}</p>
            <p className="ml-auto text-xs text-muted-foreground">{team.people}</p>
          </div>
        ))}
      </TraySheet>
    </Tray>
  );
}
