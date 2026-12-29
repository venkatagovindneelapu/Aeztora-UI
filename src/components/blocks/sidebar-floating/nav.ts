import { BanknoteIcon, Building2Icon, KeyRoundIcon, WrenchIcon, type LucideIcon } from "lucide-react"

import { firstBuildings } from "./data"

/** `title` is the heading of the page when the short label needs its group to make sense. */
export type Page = { id: string; label: string; title?: string }

export const nav: { id: string; label: string; icon: LucideIcon; pages: Page[] }[] = [
  { id: "buildings", label: "Buildings", icon: Building2Icon, pages: firstBuildings.map(({ id, name }) => ({ id, label: name })) },
  { id: "tenants", label: "Tenants", icon: KeyRoundIcon, pages: [{ id: "leases", label: "Leases" }, { id: "leaving", label: "Leaving soon" }] },
  { id: "repairs", label: "Repairs", icon: WrenchIcon, pages: [{ id: "repairs-open", label: "Open", title: "Open repairs" }, { id: "repairs-done", label: "Finished", title: "Finished repairs" }] },
  { id: "money", label: "Money", icon: BanknoteIcon, pages: [{ id: "rent-late", label: "Rent late" }, { id: "rent-roll", label: "Rent roll" }] },
]

export const groupOf = (page: string) => nav.find((group) => group.pages.some((item) => item.id === page))
