import { cn } from "@/lib/utils"

export type Customer = {
  id: string
  name: string
  /** What they use it for, shown in place of the mark on hover and focus. */
  use: string
  /** The wordmark, set in type. All of them share one cap height of about 18px. */
  mark: React.ReactNode
}

function Glyph({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={cn("size-6 shrink-0 fill-current", className)}
    >
      {children}
    </svg>
  )
}

export const customers: Customer[] = [
  {
    id: "halden",
    name: "Halden Press",
    use: "14 magazines, one calendar",
    mark: (
      <span className="font-serif text-[1.4rem] tracking-tight">
        Halden <i>Press</i>
      </span>
    ),
  },
  {
    id: "norrvik",
    name: "Norrvik",
    use: "Handovers across 6 ports",
    mark: (
      <span className="flex items-center gap-2 text-lg font-semibold tracking-[0.18em] uppercase">
        <Glyph className="size-5">
          <path d="M2 20 12 3l10 17h-5.5L12 12.2 7.5 20z" />
        </Glyph>
        Norrvik
      </span>
    ),
  },
  {
    id: "oat",
    name: "Oatfield",
    use: "Rotas for 31 bakeries",
    mark: (
      <span className="flex items-center gap-1.5 text-[1.4rem] font-bold tracking-[-0.06em] lowercase">
        <Glyph className="size-5">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" className="stroke-background stroke-2" />
        </Glyph>
        oatfield
      </span>
    ),
  },
  {
    id: "teller",
    name: "Teller and Voss",
    use: "Client reviews every Friday",
    mark: (
      <span className="font-serif text-lg tracking-[0.12em] uppercase">
        Teller<span className="px-1 text-base italic lowercase">&amp;</span>Voss
      </span>
    ),
  },
  {
    id: "kobble",
    name: "Kobble",
    use: "4 games shipped on time",
    mark: (
      <span className="flex items-center gap-2 font-mono text-xl font-semibold tracking-tighter">
        <Glyph className="size-5">
          <path d="M2 2h9v9H2zM13 13h9v9h-9zM13 2h9v9h-9z" />
        </Glyph>
        kobble
      </span>
    ),
  },
  {
    id: "ostra",
    name: "Ostra Hospital",
    use: "Night shifts in 9 wards",
    mark: (
      <span className="flex items-center gap-2 text-lg leading-none font-medium tracking-tight">
        <Glyph className="size-5">
          <path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z" />
        </Glyph>
        Ostra Hospital
      </span>
    ),
  },
  {
    id: "field",
    name: "Field Notes on Water",
    use: "Research trips and boats",
    mark: (
      <span className="text-left text-[0.9rem] leading-[1.05] font-semibold tracking-tight">
        Field Notes
        <br />
        on Water
      </span>
    ),
  },
  {
    id: "quarto",
    name: "Quarto Bikes",
    use: "Workshop slots in 12 shops",
    mark: (
      <span className="flex items-center gap-1.5 text-xl font-black tracking-[-0.04em] italic">
        QUARTO
      </span>
    ),
  },
  {
    id: "senna",
    name: "Senna Lab",
    use: "Shared microscopes, no queue",
    mark: (
      <span className="flex items-baseline text-[1.35rem] font-light tracking-tight">
        senna<span className="font-semibold">lab</span>
        <span className="ml-0.5 size-1.5 rounded-full bg-current" />
      </span>
    ),
  },
  {
    id: "brae",
    name: "Brae and Daughters",
    use: "Deliveries on 80 routes",
    mark: (
      <span className="border-y-[1.5px] border-current px-1 py-0.5 font-serif text-base font-semibold tracking-wide">
        Brae &amp; Daughters
      </span>
    ),
  },
]
