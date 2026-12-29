import { CalendarIcon, HouseIcon, InboxIcon, SettingsIcon, UsersIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { facePhoto } from "@/lib/sample-photos";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const pages = [
  { title: "Today", icon: HouseIcon, active: true },
  { title: "Orders", icon: InboxIcon, count: 12 },
  { title: "Calendar", icon: CalendarIcon },
  { title: "Clients", icon: UsersIcon },
];

const projects = ["Spring catalogue", "Museum tickets", "Tea labels"];

export default function SidebarDemo() {
  return (
    <SidebarProvider contained className="h-104 rounded-xl ring-1 ring-foreground/10 [--sidebar-width:13rem]">
      <Sidebar>
        <SidebarHeader>
          <p className="flex h-8 items-center px-2 text-sm font-semibold">Marsh Lane Press</p>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {pages.map((page) => (
                  <SidebarMenuItem key={page.title}>
                    <SidebarMenuButton isActive={page.active} render={<a href="#" />}>
                      <page.icon />
                      <span>{page.title}</span>
                    </SidebarMenuButton>
                    {page.count ? <SidebarMenuBadge>{page.count}</SidebarMenuBadge> : null}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>On press</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {projects.map((project) => (
                  <SidebarMenuItem key={project}>
                    <SidebarMenuButton render={<a href="#" />}>
                      <span>{project}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Avatar size="sm" className="-ml-1">
                  <AvatarImage src={facePhoto("Amara Osei")} alt="" />
                  <AvatarFallback>AO</AvatarFallback>
                </Avatar>
                <span>Amara Osei</span>
                <SettingsIcon className="ml-auto text-muted-foreground" />
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-3">
          <SidebarTrigger />
          <h2 className="text-sm font-medium">Today</h2>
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
