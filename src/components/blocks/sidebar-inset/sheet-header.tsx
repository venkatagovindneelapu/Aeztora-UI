import { SidebarTrigger } from "@/components/ui/sidebar"

export function SheetHeader({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <header className="flex h-12 shrink-0 items-center gap-2 border-b px-3">
      <SidebarTrigger />
      <h1 className="truncate text-sm font-medium">{title}</h1>
      <div className="ml-auto">{children}</div>
    </header>
  )
}
