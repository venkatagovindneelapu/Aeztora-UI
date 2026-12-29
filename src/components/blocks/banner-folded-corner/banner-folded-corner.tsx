import { samplePhoto } from "@/lib/sample-photos"

import { Corner } from "./corner"

const pots = [
  { name: "Speckled mug", price: "$24", photo: samplePhoto("speckled-mug"), alt: "Mug with small brown speckles" },
  { name: "Dinner plate", price: "$38", photo: samplePhoto("plate"), alt: "Grey plate with a dark rim, from above" },
  { name: "Dotted jug", price: "$62", photo: samplePhoto("pitcher"), alt: "White jug with large blue dots" },
]

/** An announcement that lives in the corner of the page. Put `<Corner />` anywhere on your page, it finds the corner by itself. */
export function BannerFoldedCorner({ sample }: { sample?: "none" }) {
  if (sample === "none") return <Corner />
  return (
    <div className="min-h-svh w-full overflow-x-hidden bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 pt-6 pb-10 sm:px-6 lg:px-8">
        <p className="font-heading text-lg font-semibold tracking-tight">Ostler Street Pottery</p>
        <p className="mt-20 max-w-2xl font-heading text-5xl leading-[0.98] font-semibold tracking-tighter text-balance sm:mt-16 sm:text-7xl">Pots for every day, made on one street</p>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {pots.map((pot) => (
            <li key={pot.name} className="last:max-sm:hidden">
              <img src={pot.photo} alt={pot.alt} className="aspect-square w-full object-cover" />
              <p className="mt-2 flex justify-between text-sm">
                {pot.name}
                <span className="text-muted-foreground tabular-nums">{pot.price}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
      <Corner />
    </div>
  )
}
