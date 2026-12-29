import { BoxIcon, HomeIcon, InboxIcon, MenuIcon, SettingsIcon, UsersIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const links = [
  { label: "Home", icon: HomeIcon },
  { label: "Inbox", icon: InboxIcon, count: 12 },
  { label: "Products", icon: BoxIcon },
  { label: "Customers", icon: UsersIcon },
  { label: "Settings", icon: SettingsIcon },
];

export default function SheetNavigation() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" size="icon" aria-label="Open menu" />}>
        <MenuIcon />
      </SheetTrigger>
      <SheetContent side="left" variant="floating" className="gap-0 data-[side=left]:sm:max-w-64">
        <SheetHeader>
          <SheetTitle>Harbor Supply</SheetTitle>
          <SheetDescription className="sr-only">Main menu</SheetDescription>
        </SheetHeader>
        <nav className="flex flex-col gap-0.5 p-2 pt-0">
          {links.map(({ label, icon: Icon, count }, index) => (
            <SheetClose
              key={label}
              nativeButton={false}
              render={<a href="#" aria-current={index === 1 ? "page" : undefined} />}
              className="flex h-9 items-center gap-2.5 rounded-lg px-2 text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:bg-accent aria-[current=page]:font-medium aria-[current=page]:text-foreground"
            >
              <Icon className="size-4" />
              {label}
              {count ? <span className="ml-auto pr-1 text-xs tabular-nums">{count}</span> : null}
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
