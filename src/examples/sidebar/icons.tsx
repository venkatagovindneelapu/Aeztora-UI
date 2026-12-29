import { ChartLineIcon, FolderIcon, HouseIcon, ScissorsIcon, SearchIcon, SettingsIcon } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const pages = [
  { title: "Home", icon: HouseIcon },
  { title: "Search", icon: SearchIcon },
  { title: "Patterns", icon: FolderIcon, active: true },
  { title: "Reports", icon: ChartLineIcon },
];

export default function SidebarIcons() {
  return (
    <SidebarProvider
      contained
      defaultOpen={false}
      className="h-88 rounded-xl ring-1 ring-foreground/10 [--sidebar-width:13rem]"
    >
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" render={<a href="#" />}>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <ScissorsIcon />
                </span>
                <span className="font-semibold">Cut and Fold</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              {pages.map((page) => (
                <SidebarMenuItem key={page.title}>
                  <SidebarMenuButton tooltip={page.title} isActive={page.active} render={<a href="#" />}>
                    <page.icon />
                    <span>{page.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Settings">
                <SettingsIcon />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-3">
          <SidebarTrigger />
          <h2 className="text-sm font-medium">Patterns</h2>
        </header>
        <div className="grid flex-1 grid-cols-2 grid-rows-[6rem_1fr] gap-3 p-3">
          <div className="rounded-lg bg-muted/60" />
          <div className="rounded-lg bg-muted/60" />
          <p className="col-span-2 flex items-center justify-center rounded-lg bg-muted/60 p-4 text-center text-sm text-balance text-muted-foreground">
            Your page goes here.
          </p>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
