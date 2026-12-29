import { goods } from "./data"

/** Only here so there is something to scroll. Put your own page in its place. */
export function SamplePage() {
  return (
    <main className="px-4 pb-24 sm:px-6 lg:px-8">
      <ul className="grid gap-x-4 gap-y-8 md:grid-cols-3">
        {goods.map((item) => (
          <li key={item.path}>
            <img src={item.photo} alt={item.alt} className="aspect-[4/5] w-full object-cover" />
            <p className="mt-3 flex justify-between gap-4 font-medium">
              {item.name}
              <span className="tabular-nums">{item.price}</span>
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-28 max-w-3xl font-heading text-4xl leading-tight font-medium tracking-tight text-balance sm:text-6xl">
        We pour on Mondays and cut on Thursdays. In between, everything rests.
      </p>
    </main>
  )
}
