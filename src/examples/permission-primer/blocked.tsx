import { CalendarClockIcon } from "lucide-react";
import { PermissionPrimer, PermissionPrimerSample } from "@/components/ui/permission-primer";

export default function PermissionPrimerBlocked() {
  return (
    <PermissionPrimer
      defaultState="denied"
      description="A notice ten minutes before each lesson."
      samples={
        <PermissionPrimerSample media={<CalendarClockIcon />} title="Cello lesson in 10 minutes" time="15:50">
          Room 3, with Mirela
        </PermissionPrimerSample>
      }
    />
  );
}
