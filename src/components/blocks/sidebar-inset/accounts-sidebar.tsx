"use client"

import * as React from "react"
import {
  ArrowDownLeftIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
  PaperclipIcon,
  type LucideIcon,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { facePhoto } from "@/lib/sample-photos"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { looks, shortMoney, type Account } from "./data"

const lookIcons: Record<string, LucideIcon> = {
  in: ArrowDownLeftIcon,
  out: ArrowUpRightIcon,
  receipts: PaperclipIcon,
}

type AccountsSidebarProps = {
  accounts: Account[]
  total: number
  view: string
  onView: (view: string) => void
  missing: number
}

export function AccountsSidebar({
  accounts,
  total,
  view,
  onView,
  missing,
}: AccountsSidebarProps) {
  const { setOpenMobile } = useSidebar()
  const link = (id: string) => ({
    isActive: view === id,
    "aria-current": view === id ? ("page" as const) : undefined,
    onClick: () => {
      onView(id)
      setOpenMobile(false)
    },
  })

  return (
    <Sidebar variant="inset">
      <SidebarHeader className="md:p-0">
        <CompanyMenu />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup className="md:px-0">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                {...link("all")}
                className="h-auto flex-col items-start gap-0 px-3 py-2.5"
              >
                <span className="text-xs font-normal text-muted-foreground">
                  All accounts
                </span>
                <span className="text-lg leading-6 font-semibold text-foreground">
                  {shortMoney(total)}
                </span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup className="pt-0 md:px-0">
          <SidebarGroupLabel className="px-3">Accounts</SidebarGroupLabel>
          <SidebarMenu className="gap-px">
            {accounts.map((account) => (
              <SidebarMenuItem key={account.id}>
                <SidebarMenuButton {...link(account.id)} className="h-9 px-3">
                  <span className="truncate">{account.name}</span>
                  <span className="ml-auto shrink-0 font-normal text-muted-foreground">
                    {shortMoney(account.balance)}
                  </span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup className="md:px-0">
          <SidebarGroupLabel className="px-3">Across accounts</SidebarGroupLabel>
          <SidebarMenu className="gap-px">
            {looks.map((look) => {
              const Icon = lookIcons[look.id]
              return (
                <SidebarMenuItem key={look.id}>
                  <SidebarMenuButton
                    {...link(look.id)}
                    className="px-3 [&>svg]:text-muted-foreground"
                  >
                    <Icon />
                    <span>{look.label}</span>
                  </SidebarMenuButton>
                  {look.id === "receipts" && missing > 0 && (
                    <SidebarMenuBadge className="right-3 justify-end px-0 font-normal text-muted-foreground normal-nums">
                      {missing}
                    </SidebarMenuBadge>
                  )}
                </SidebarMenuItem>
              )
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="md:p-0">
        <PersonMenu />
      </SidebarFooter>
    </Sidebar>
  )
}

const companies = ["Osier Studio", "Osier Rentals"]

function CompanyMenu() {
  const [company, setCompany] = React.useState(companies[0])
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton className="h-10 px-3 font-semibold text-foreground data-open:bg-sidebar-accent" />
            }
          >
            <span className="truncate">{company}</span>
            <ChevronDownIcon className="text-muted-foreground" />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>Your companies</DropdownMenuLabel>
              <DropdownMenuRadioGroup value={company} onValueChange={setCompany}>
                {companies.map((name) => (
                  <DropdownMenuRadioItem key={name} value={name} closeOnClick>
                    {name}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Add a company</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

function PersonMenu() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton className="h-10 px-2 data-open:bg-sidebar-accent" />
            }
          >
            <Avatar size="sm">
              <AvatarImage src={facePhoto("Astrid Lindqvist")} alt="" />
              <AvatarFallback className="bg-sidebar-accent text-[10px] font-medium">
                AL
              </AvatarFallback>
            </Avatar>
            <span className="truncate">Astrid Lindqvist</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Owner of Osier Studio</DropdownMenuLabel>
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>People and limits</DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
