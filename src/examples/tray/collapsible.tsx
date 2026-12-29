import { ChevronDownIcon } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Tray, TrayDescription, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

export default function TrayCollapsible() {
  return (
    <Collapsible defaultOpen render={<Tray className="w-full max-w-md gap-0" />}>
      <CollapsibleTrigger
        render={<TrayHeader className="group/header cursor-pointer rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50" />}
        nativeButton={false}
      >
        <TrayTitle>Packing list</TrayTitle>
        <TrayDescription>4 of 6 packed</TrayDescription>
        <ChevronDownIcon className="ml-auto transition-transform duration-200 group-data-panel-open/header:rotate-180 motion-reduce:transition-none" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <TraySheet className="mt-1 leading-relaxed">
          Tent, sleeping bags, stove and lamp are in the car. Still to find: the water filter and the spare rope.
        </TraySheet>
      </CollapsibleContent>
    </Collapsible>
  );
}
