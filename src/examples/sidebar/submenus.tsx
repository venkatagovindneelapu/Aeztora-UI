import { BookOpenIcon, ChevronRightIcon, PlusIcon, UtensilsIcon } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

const sections = [
  { title: "Recipes", icon: UtensilsIcon, pages: ["Bread", "Soups", "Preserves"], open: true },
  { title: "Notebook", icon: BookOpenIcon, pages: ["Suppliers", "Oven times"] },
];

export default function SidebarSubmenus() {
  return (
    <SidebarProvider contained className="h-80 rounded-xl ring-1 ring-foreground/10 [--sidebar-width:13rem]">
      <Sidebar>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Kitchen</SidebarGroupLabel>
            <SidebarGroupAction aria-label="Add a section">
              <PlusIcon />
            </SidebarGroupAction>
            <SidebarMenu>
              {sections.map((section) => (
                <Collapsible key={section.title} defaultOpen={section.open} render={<SidebarMenuItem />}>
                  <CollapsibleTrigger render={<SidebarMenuButton className="group/section" />}>
                    <section.icon />
                    <span className="flex-1 truncate">{section.title}</span>
                    <ChevronRightIcon className="text-muted-foreground transition-transform duration-200 group-data-panel-open/section:rotate-90 motion-reduce:transition-none" />
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub className="mt-0.5">
                      {section.pages.map((page) => (
                        <SidebarMenuSubItem key={page}>
                          <SidebarMenuSubButton href="#" isActive={page === "Soups"}>
                            <span>{page}</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </Collapsible>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-3">
          <SidebarTrigger />
          <h2 className="text-sm font-medium">Soups</h2>
        </header>
        <div className="m-3 flex-1 rounded-lg bg-muted/60" />
      </SidebarInset>
    </SidebarProvider>
  );
}
