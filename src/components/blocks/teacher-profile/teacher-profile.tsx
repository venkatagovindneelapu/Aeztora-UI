import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { facePhoto } from "@/lib/sample-photos"

import { courses, facts, story } from "./data"
import { Talk } from "./talk"

export function TeacherProfile() {
  return (
    <article className="w-full bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-24">
        <header className="grid items-end gap-x-10 gap-y-8 sm:grid-cols-[14rem_minmax(0,1fr)]">
          <img src={facePhoto("Eamon")} alt="Eamon Tully, an older man with a white cap" className="aspect-square w-40 rounded-xl object-cover shadow-floating sm:w-full" />
          <div>
            <p className="text-muted-foreground">Teaches navigation</p>
            <h1 className="mt-2 font-heading text-6xl leading-[0.92] font-medium tracking-[-0.03em] sm:text-7xl lg:text-9xl">Eamon Tully</h1>
          </div>
        </header>

        <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_24rem] xl:gap-x-24">
          <div className="min-w-0">
            <p className="max-w-3xl font-heading text-2xl leading-snug text-pretty sm:text-3xl sm:leading-[1.3]">
              &ldquo;I do not teach you to be brave. I teach you to know where you are, so that you do not have to be.&rdquo;
            </p>
            <dl className="mt-10 grid grid-cols-3 border-y">
              {facts.map((fact) => (
                <div key={fact.name} className="flex flex-col-reverse justify-end py-4 not-first:border-l not-first:pl-4 not-last:pr-4 sm:not-first:pl-6">
                  <dt className="mt-1 text-sm text-pretty text-muted-foreground">{fact.name}</dt>
                  <dd className="font-heading text-2xl font-medium tracking-tight tabular-nums sm:text-4xl">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <h2 className="mt-14 font-heading text-3xl font-medium tracking-tight">How he got here</h2>
            <ol className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 sm:pb-20">
              {story.map((part, i) => (
                <li key={part.year} className={i % 2 ? "sm:translate-y-20" : ""}>
                  <img src={part.photo} alt={part.alt} className="aspect-4/3 w-full rounded-xl object-cover" />
                  <p className="mt-4 flex items-baseline gap-3">
                    <span className="font-heading text-lg text-brand tabular-nums">{part.year}</span>
                    <span className="font-heading text-xl leading-tight font-medium">{part.title}</span>
                  </p>
                  <p className="mt-1.5 text-pretty text-muted-foreground">{part.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Talk />
            <h2 className="mt-10 font-heading text-xl font-medium">His courses</h2>
            <ul className="mt-3 divide-y border-y">
              {courses.map((course) => (
                <li key={course.name}>
                  <a href="#course" className="group flex items-center gap-4 py-3 outline-none focus-visible:bg-muted">
                    <img src={course.photo} alt="" className="size-14 shrink-0 rounded-lg object-cover" />
                    <span className="min-w-0 flex-1">
                      <span className="block leading-tight font-medium underline-offset-4 group-hover:underline">{course.name}</span>
                      <span className="mt-0.5 block text-sm text-muted-foreground">{course.note}</span>
                    </span>
                    <span className="text-sm font-medium tabular-nums">{course.price}</span>
                  </a>
                </li>
              ))}
            </ul>
            <Button size="lg" variant="outline" className="mt-5 h-10 w-full" nativeButton={false} render={<a href="#course" />}>
              Start with the first one
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </aside>
        </div>
      </div>
    </article>
  )
}
