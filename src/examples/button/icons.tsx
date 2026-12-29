import { BellIcon, DownloadIcon, PlusIcon, SettingsIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ButtonIcons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button>
        <PlusIcon data-icon="inline-start" />
        New invoice
      </Button>
      <Button variant="outline">
        <DownloadIcon data-icon="inline-start" />
        Export
      </Button>
      <Button variant="ghost" size="icon" aria-label="Notifications">
        <BellIcon />
      </Button>
      <Button variant="ghost" size="icon" aria-label="Settings">
        <SettingsIcon />
      </Button>
    </div>
  );
}
