"use client"

import * as React from "react"
import { ArrowLeftIcon, ChevronRightIcon, HouseIcon, LampDeskIcon, PackageIcon, SlidersHorizontalIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"
import { samplePhoto } from "@/lib/sample-photos"

import { orders, shelves, type Product, type ShelfId } from "./data"

/** Where someone is. The sidebar shows the level around it. */
export type Path = { page: "today" | "orders" | "rules" | "shelves" | "shelf" | "product"; shelf?: ShelfId; product?: string }

type DrillNavProps = { path: Path; onGo: (path: Path, stay?: boolean) => void; products: Product[] }

const levelOf = (path: Path) => (path.page === "shelves" ? 1 : path.shelf ? 2 : 0)

export function DrillNav({ path, onGo, products }: DrillNavProps) {
  const calm = useReducedMotion()
  const level = levelOf(path)
  const [last, setLast] = React.useState(level)
  const [way, setWay] = React.useState(1)
  if (last !== level) {
    setWay(level > last ? 1 : -1)
    setLast(level)
  }
  const shelf = shelves.find((item) => item.id === path.shelf)

  return (
    <nav aria-label="Shop" className="relative flex h-full w-full flex-col overflow-hidden bg-sidebar text-sm md:w-72 md:border-r">
      <div className="flex h-14 shrink-0 items-center gap-2.5 px-4 font-semibold tracking-tight">
        <span aria-hidden className="grid size-5 grid-cols-2 gap-0.5">
          <span className="bg-foreground" />
          <span className="border border-foreground" />
          <span className="border border-foreground" />
          <span className="bg-foreground" />
        </span>
        Plain and Pine
      </div>
      {/* How deep you are: one line per level. */}
      <div aria-hidden className="mx-4 grid shrink-0 grid-cols-3 gap-1">
        {[0, 1, 2].map((step) => (
          <span key={step} className={cn("h-0.5 transition-colors duration-250", step <= level ? "bg-foreground" : "bg-foreground/15")} />
        ))}
      </div>
      <div className="relative min-h-0 flex-1">
        <AnimatePresence initial={false} custom={way}>
          <motion.div
            key={level}
            custom={way}
            variants={{
              out: (from: number) => (calm ? { opacity: 0 } : { x: from > 0 ? "100%" : "-30%", opacity: from > 0 ? 1 : 0 }),
              here: { x: 0, opacity: 1 },
              gone: (from: number) => (calm ? { opacity: 0 } : { x: from > 0 ? "-30%" : "100%", opacity: from > 0 ? 0 : 1 }),
            }}
            initial="out"
            animate="here"
            exit="gone"
            transition={{ type: "spring", stiffness: 380, damping: 38 }}
            className="absolute inset-0 flex flex-col overflow-y-auto bg-sidebar p-2 pt-3"
          >
            {level === 0 ? (
              <ul className="space-y-0.5">
                <Row icon={<HouseIcon />} active={path.page === "today"} onClick={() => onGo({ page: "today" })}>Today</Row>
                <Row icon={<PackageIcon />} end={orders.length} active={path.page === "orders"} onClick={() => onGo({ page: "orders" })}>Orders to pack</Row>
                <Row icon={<LampDeskIcon />} end={products.length} deeper onClick={() => onGo({ page: "shelves" }, true)}>Shelves</Row>
                <Row icon={<SlidersHorizontalIcon />} active={path.page === "rules"} onClick={() => onGo({ page: "rules" })}>Shop rules</Row>
              </ul>
            ) : null}
            {level === 1 ? (
              <>
                <Back onClick={() => onGo({ page: "today" }, true)}>Shop</Back>
                <p className="px-2.5 pt-2 pb-3 font-heading text-2xl font-semibold tracking-tight">Shelves</p>
                <ul className="space-y-1">
                  {shelves.map((item) => (
                    <Row key={item.id} photo={item.photo} end={products.filter((one) => one.shelf === item.id).length} deeper onClick={() => onGo({ page: "shelf", shelf: item.id })}>
                      {item.name}
                    </Row>
                  ))}
                </ul>
              </>
            ) : null}
            {level === 2 && shelf ? (
              <>
                <Back onClick={() => onGo({ page: "shelves" }, true)}>Shelves</Back>
                <p className="px-2.5 pt-2 pb-3 font-heading text-2xl font-semibold tracking-tight">{shelf.name}</p>
                <ul className="space-y-1">
                  <Row active={path.page === "shelf"} onClick={() => onGo({ page: "shelf", shelf: shelf.id })}>The whole shelf</Row>
                  {products
                    .filter((item) => item.shelf === shelf.id)
                    .map((item) => (
                      <Row
                        key={item.id}
                        photo={item.photo}
                        end={item.stock}
                        low={item.stock <= 5}
                        active={path.product === item.id}
                        onClick={() => onGo({ page: "product", shelf: shelf.id, product: item.id })}
                      >
                        {item.name}
                      </Row>
                    ))}
                </ul>
              </>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>
    </nav>
  )
}

function Back({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-9 w-fit items-center gap-2 rounded-lg px-2.5 text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
    >
      <ArrowLeftIcon aria-hidden className="size-4" />
      <span className="sr-only">Back to </span>
      {children}
    </button>
  )
}

type RowProps = { icon?: React.ReactNode; photo?: string; end?: number; low?: boolean; deeper?: boolean; active?: boolean; onClick: () => void; children: React.ReactNode }

function Row({ icon, photo, end, low, deeper, active, onClick, children }: RowProps) {
  return (
    <li>
      <button
        type="button"
        aria-current={active ? "page" : undefined}
        onClick={onClick}
        className={cn(
          "group/row flex w-full items-center gap-2.5 rounded-lg px-2.5 text-left font-medium text-muted-foreground transition-colors outline-none hover:bg-foreground/5 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset aria-[current]:bg-foreground/8 aria-[current]:text-foreground [&>svg]:size-4 [&>svg]:shrink-0",
          photo ? "h-13 px-1.5" : "h-10"
        )}
      >
        {photo ? <img src={samplePhoto(photo)} alt="" className="size-10 shrink-0 rounded-md object-cover" /> : icon}
        <span className="min-w-0 flex-1 truncate">{children}</span>
        {end === undefined ? null : <span className={cn("text-xs font-normal tabular-nums", low && "font-medium text-warning")}>{low && !end ? "Sold out" : end}</span>}
        {deeper ? <ChevronRightIcon aria-hidden className="opacity-60 transition-transform duration-150 group-hover/row:translate-x-0.5" /> : null}
      </button>
    </li>
  )
}
