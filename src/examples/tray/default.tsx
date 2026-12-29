import { PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tray,
  TrayAction,
  TrayDescription,
  TrayFooter,
  TrayHeader,
  TraySheet,
  TrayTitle,
} from "@/components/ui/tray";

const rooms = [
  { name: "North room", detail: "8 seats", state: "Free until 11:30" },
  { name: "Garden room", detail: "4 seats", state: "Busy until 10:15" },
  { name: "Loft", detail: "12 seats", state: "Free all day" },
];

export default function TrayDemo() {
  return (
    <Tray className="w-full max-w-md">
      <TrayHeader>
        <TrayTitle>Meeting rooms</TrayTitle>
        <TrayDescription>2 free now</TrayDescription>
        <TrayAction>
          <Button variant="ghost" size="sm">
            <PlusIcon data-icon="inline-start" />
            Book
          </Button>
        </TrayAction>
      </TrayHeader>
      <TraySheet className="divide-y py-0">
        {rooms.map((room) => (
          <div key={room.name} className="flex items-center gap-2 py-2.5">
            <span className="font-medium">{room.name}</span>
            <span className="text-muted-foreground">{room.detail}</span>
            <span className="ml-auto text-right">{room.state}</span>
          </div>
        ))}
      </TraySheet>
      <TrayFooter>Updated a minute ago</TrayFooter>
    </Tray>
  );
}
