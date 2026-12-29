"use client"

import * as React from "react"
import { ChevronRightIcon, ChevronsUpDownIcon } from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"
import { pounds } from "./data"
import { groupOf, nav } from "./nav"

type LettingsSidebarProps = {
  page: string
  onNavigate: (page: string) => void
  counts: Record<string, number>
  due: number
  late: number
}

export function LettingsSidebar({
  page,
  onNavigate,
  counts,
  due,
  late,
}: LettingsSidebarProps) {
  const { setOpenMobile } = useSidebar()
  // One section open at a time keeps the panel short enough to never scroll.
  const [openGroup, setOpenGroup] = React.useState<string | undefined>(
    groupOf(page)?.id
  )

  return (
    <Sidebar
      variant="floating"
      className="md:pr-2 [&_[data-slot=sidebar-inner]]:rounded-xl! [&_[data-slot=sidebar-inner]]:bg-card [&_[data-slot=sidebar-inner]]:shadow-raised! [&_[data-slot=sidebar-inner]]:ring-foreground/10!"
    >
      <SidebarHeader>
        <AccountMenu />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup className="py-1">
          <SidebarMenu className="gap-0.5">
            {nav.map((group) => {
              const holdsPage = group.pages.some((item) => item.id === page)
              const total = group.pages.reduce(
                (sum, item) => sum + (counts[item.id] ?? 0),
                0
              )
              return (
                <Collapsible
                  key={group.id}
                  open={openGroup === group.id}
                  onOpenChange={(open) => setOpenGroup(open ? group.id : undefined)}
                  className="group/nav"
                  render={<SidebarMenuItem />}
                >
                  <CollapsibleTrigger
                    render={
                      <SidebarMenuButton
                        className={cn(
                          "[&>svg]:text-muted-foreground",
                          holdsPage && "font-medium [&>svg:first-child]:text-foreground"
                        )}
                      />
                    }
                  >
                    <group.icon />
                    <span className="truncate">{group.label}</span>
                    <span className="ml-auto text-xs font-normal text-muted-foreground group-data-open/nav:hidden">
                      {total || ""}
                    </span>
                    <ChevronRightIcon className="size-3.5! transition-transform duration-150 group-data-open/nav:ml-auto group-data-open/nav:rotate-90 motion-reduce:transition-none" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none">
                    <SidebarMenuSub className="mr-0 gap-px py-1 pr-0">
                      {group.pages.map((item) => {
                        const active = item.id === page
                        return (
                          <SidebarMenuSubItem
                            key={item.id}
                            className={cn(
                              active &&
                                "before:absolute before:inset-y-1 before:-left-[11px] before:w-0.5 before:rounded-full before:bg-foreground"
                            )}
                          >
                            <SidebarMenuSubButton
                              render={<button type="button" />}
                              isActive={active}
                              aria-current={active ? "page" : undefined}
                              onClick={() => {
                                onNavigate(item.id)
                                setOpenMobile(false)
                              }}
                              className="w-full text-muted-foreground data-active:bg-transparent data-active:font-medium"
                            >
                              <span className="truncate">{item.label}</span>
                              <span className="ml-auto text-xs font-normal text-muted-foreground">
                                {counts[item.id] || ""}
                              </span>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        )
                      })}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </Collapsible>
              )
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="rounded-lg bg-muted p-3 text-xs">
          <p className="flex justify-between gap-2">
            <span className="text-muted-foreground">December rent</span>
            <span className="font-medium">{Math.round(((due - late) / due) * 100)}%</span>
          </p>
          <div className="mt-2 h-1 overflow-hidden rounded-xs bg-muted-foreground/20">
            <div
              className="h-full rounded-xs bg-foreground"
              style={{ width: `${((due - late) / due) * 100}%` }}
            />
          </div>
          <p className="mt-2 text-muted-foreground">
            {pounds(due - late)} in, {pounds(late)} to come
          </p>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

function AccountMenu() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton size="lg" className="px-1.5 data-open:bg-sidebar-accent" />
            }
          >
            <span
              aria-hidden="true"
              className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className="size-4">
                <path d="M4.5 2.5h7l1.5 11H9.5L8.75 8h-1.5L6.5 13.5H3z" />
              </svg>
            </span>
            <span className="grid flex-1 leading-tight">
              <span className="truncate font-medium">Keystone Lettings</span>
              <span className="truncate text-xs text-muted-foreground">Maud Ferrier</span>
            </span>
            <ChevronsUpDownIcon className="text-muted-foreground" />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>maud@keystone.example</DropdownMenuLabel>
              <DropdownMenuItem>Office settings</DropdownMenuItem>
              <DropdownMenuItem>Invite a colleague</DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
