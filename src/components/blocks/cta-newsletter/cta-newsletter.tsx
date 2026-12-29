import { BusChart, DaylightChart, LoafChart } from "./charts"
import { SignUp } from "./sign-up"

const issues = [
  {
    number: 214,
    date: "17 December",
    title: "The day the evenings turn",
    minutes: 4,
    Chart: DaylightChart,
  },
  {
    number: 213,
    date: "10 December",
    title: "Why your bus is always late",
    minutes: 6,
    Chart: BusChart,
  },
  {
    number: 212,
    date: "3 December",
    title: "Two shops tripled the price of a loaf",
    minutes: 5,
    Chart: LoafChart,
  },
]

export function CtaNewsletter() {
  return (
    <section
      aria-labelledby="newsletter-title"
      className="w-full border-y bg-background text-foreground"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-x-16 gap-y-8 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <h2
              id="newsletter-title"
              className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
            >
              One chart, explained slowly
            </h2>
            <p className="mt-3 max-w-md text-base text-pretty text-muted-foreground">
              Slow Data arrives on Thursday mornings. A single chart about
              ordinary life, and the five minutes it takes to understand it.
            </p>
          </div>
          <SignUp />
        </div>

        <ul
          aria-label="The last three issues"
          className="grid border-t max-md:divide-y md:grid-cols-3 md:divide-x"
        >
          {issues.map(({ Chart, ...issue }) => (
            <li
              key={issue.number}
              className="group relative py-6 md:px-6 md:py-8 md:first:pl-0 md:last:pr-0"
            >
              <Chart />
              <p className="mt-5 font-medium text-balance">
                <a
                  href="#"
                  className="rounded-sm underline-offset-4 outline-none group-hover:underline after:absolute after:inset-0 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {issue.title}
                </a>
              </p>
              <p className="mt-1 text-sm text-muted-foreground tabular-nums">
                No. {issue.number}, {issue.date}, {issue.minutes} min
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
