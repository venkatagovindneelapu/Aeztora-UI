import { ArrowDownIcon, ArrowLeftIcon, ArrowRightIcon, ArrowUpIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const sides = [
  { side: "left", icon: ArrowLeftIcon, text: "Good for navigation on small screens." },
  { side: "top", icon: ArrowUpIcon, text: "Good for search or a short announcement." },
  { side: "bottom", icon: ArrowDownIcon, text: "Good for quick choices on a phone." },
  { side: "right", icon: ArrowRightIcon, text: "Good for details and forms next to a list." },
] as const;

export default function SheetSides() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {sides.map(({ side, icon: Icon, text }) => (
        <Sheet key={side}>
          <SheetTrigger render={<Button variant="outline" className="capitalize" />}>
            <Icon data-icon="inline-start" />
            {side}
          </SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>From the {side}</SheetTitle>
              <SheetDescription>{text}</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  );
}
