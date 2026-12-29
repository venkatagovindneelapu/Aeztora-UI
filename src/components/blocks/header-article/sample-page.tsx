import { article, cover } from "./data"

/** Only here so the header has something to read. Put your own article in its place. */
export function SamplePage() {
  return (
    <main className="bg-background px-4 pt-14 pb-32 text-foreground sm:px-6 sm:pt-20">
      <article className="mx-auto max-w-2xl">
        <h1 className="font-heading text-5xl leading-none font-semibold tracking-tight text-balance sm:text-7xl">{article.title}</h1>
        <p className="mt-6 text-xl leading-relaxed text-pretty text-muted-foreground">{article.lead}</p>
        <img src={cover.photo} alt={cover.alt} className="mt-10 aspect-[16/9] w-full object-cover" />
        {article.chapters.map((chapter) => [
          <h2 key={chapter.id} id={chapter.id} className="mt-14 scroll-mt-24 text-2xl font-semibold tracking-tight">
            {chapter.name}
          </h2>,
          ...chapter.text.map((text) => (
            <p key={text} className="mt-5 text-lg leading-relaxed text-pretty">
              {text}
            </p>
          )),
        ])}
      </article>
    </main>
  )
}
