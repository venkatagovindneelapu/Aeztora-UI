"use client"

import * as React from "react"
import { ArrowLeftIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { firstProducts } from "./data"
import { DrillNav, type Path } from "./drill-nav"
import { OrdersPage, PageTitle, RulesPage, ShelfPage, TodayPage } from "./other-pages"
import { ProductPage } from "./product-page"

export function SidebarDrillIn({ current = "kettle" }: { current?: string }) {
  const [products, setProducts] = React.useState(firstProducts)
  const start = products.find((item) => item.id === current)
  const [path, setPath] = React.useState<Path>(start ? { page: "product", shelf: start.shelf, product: start.id } : { page: current as Path["page"] })
  // Between two levels the page stays what it was. On a phone the menu and the page take turns.
  const [shown, setShown] = React.useState<Path>(path)
  const [reading, setReading] = React.useState(false)
  const page = React.useRef<HTMLElement>(null)

  function go(next: Path, stay = false) {
    setPath(next)
    if (stay) return
    setShown(next)
    if (next.page !== "shelf" || path.page === "shelf" || path.page === "product") setReading(true)
    page.current?.scrollTo({ top: 0 })
  }

  const product = products.find((item) => item.id === shown.product)

  return (
    <div className="flex h-svh min-h-160 overflow-hidden bg-background text-foreground">
      <div className={cn("w-full shrink-0 md:block md:w-72", reading && "hidden")}>
        <DrillNav path={path} onGo={go} products={products} />
      </div>
      <main ref={page} className={cn("min-w-0 flex-1 overflow-y-auto", reading ? "block" : "hidden md:block")}>
        <div className="sticky top-0 z-10 border-b bg-background p-2 md:hidden">
          <Button variant="ghost" onClick={() => setReading(false)}>
            <ArrowLeftIcon data-icon="inline-start" />
            Menu
          </Button>
        </div>
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-8 sm:py-10">
          {shown.page === "today" || shown.page === "shelves" ? <TodayPage products={products} onGo={go} /> : null}
          {shown.page === "orders" ? (
            <>
              <PageTitle title="Orders to pack" note="Tick a parcel when it stands by the door." />
              <OrdersPage products={products} />
            </>
          ) : null}
          {shown.page === "rules" ? <RulesPage /> : null}
          {shown.page === "shelf" && shown.shelf ? <ShelfPage shelf={shown.shelf} products={products} onGo={go} /> : null}
          {shown.page === "product" && product ? (
            <ProductPage key={product.id} product={product} onChange={(part) => setProducts((all) => all.map((item) => (item.id === product.id ? { ...item, ...part } : item)))} />
          ) : null}
        </div>
      </main>
    </div>
  )
}
