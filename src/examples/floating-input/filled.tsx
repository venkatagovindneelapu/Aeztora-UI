import { FloatingInput } from "@/components/ui/floating-input";
import { Tray, TrayHeader, TraySheet, TrayTitle, TrayAction } from "@/components/ui/tray";

export default function FloatingInputFilled() {
  return (
    <Tray className="w-full max-w-md">
      <TrayHeader>
        <TrayTitle>Send the parcel to</TrayTitle>
        <TrayAction className="text-muted-foreground tabular-nums">2.4 kg</TrayAction>
      </TrayHeader>
      <TraySheet className="grid grid-cols-6 gap-2 p-3">
        <FloatingInput variant="filled" label="Name on the bell" className="col-span-6" defaultValue="Tomasz Wilk" />
        <FloatingInput variant="filled" label="Street" className="col-span-4" defaultValue="Mosegaten" />
        <FloatingInput variant="filled" label="Number" className="col-span-2" defaultValue="18 B" />
        <FloatingInput variant="filled" label="Postcode" className="col-span-2" inputMode="numeric" />
        <FloatingInput variant="filled" label="City" className="col-span-4" />
      </TraySheet>
    </Tray>
  );
}
