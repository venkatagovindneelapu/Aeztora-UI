import { terms, type Term } from "./data"

/** Turns [words in brackets] into links to their entry. */
function linked(text: string) {
  return text.split(/(\[[^\]]+\])/).map((part, at) => {
    if (!part.startsWith("[")) return part
    const id = part.slice(1, -1)
    return (
      <a
        key={at}
        href={`#glossary-${id}`}
        className="font-medium text-foreground underline decoration-brand decoration-2 underline-offset-4 outline-none hover:text-brand focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {terms.find((term) => term.id === id)?.word.toLowerCase().split(" ")[0] ?? id}
      </a>
    )
  })
}

export function Entry({ term }: { term: Term }) {
  return (
    <div
      id={`glossary-${term.id}`}
      className="grid scroll-mt-28 gap-x-8 gap-y-3 border-t py-5 transition-colors duration-500 first:border-t-0 target:bg-brand/10 sm:grid-cols-[11rem_minmax(0,1fr)_auto]"
    >
      <dt className="text-xl font-semibold tracking-tight">{term.word}</dt>
      <dd className="max-w-md text-pretty text-muted-foreground">{linked(term.text)}</dd>
      {term.photo ? (
        <dd className="sm:justify-self-end">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={term.photo} alt={term.alt} loading="lazy" className="aspect-4/3 w-full border object-cover sm:w-44" />
        </dd>
      ) : null}
    </div>
  )
}
