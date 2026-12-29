import { Status } from "@/components/ui/status";
import { Tray, TrayAction, TrayFooter, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

const services = [
  { name: "Website", detail: "99.99% this month", state: "Working", variant: "success" },
  { name: "File uploads", detail: "Taking up to 40 seconds", state: "Slow", variant: "warning" },
  { name: "Email delivery", detail: "Down since 14:20", state: "Failing", variant: "destructive" },
] as const;

export default function StatusServices() {
  return (
    <Tray className="w-full max-w-md">
      <TrayHeader>
        <TrayTitle>Service status</TrayTitle>
        <TrayAction>
          <Status variant="success" size="sm" pulse className="text-muted-foreground">Live</Status>
        </TrayAction>
      </TrayHeader>
      <TraySheet className="divide-y p-0">
        {services.map((service) => (
          <div key={service.name} className="flex items-center justify-between gap-4 px-3 py-3">
            <div>
              <p className="font-medium">{service.name}</p>
              <p className="text-xs text-muted-foreground">{service.detail}</p>
            </div>
            <Status variant={service.variant} className="w-18">{service.state}</Status>
          </div>
        ))}
      </TraySheet>
      <TrayFooter>Checked 20 seconds ago</TrayFooter>
    </Tray>
  );
}
