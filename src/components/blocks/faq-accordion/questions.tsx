import * as React from "react"

export type Question = {
  /** Used in the address, so a link can open this answer: `#faq-skip`. */
  id: string
  question: string
  answer: React.ReactNode
}

const days = [
  { area: "City centre and Eastfield", day: "Wednesday", order: "Mon, 8 pm" },
  { area: "Northgate and the villages", day: "Thursday", order: "Tue, 8 pm" },
  { area: "South of the river", day: "Friday", order: "Wed, 8 pm" },
]

export const questions: Question[] = [
  {
    id: "faq-day",
    question: "Which day does my box come?",
    answer: (
      <>
        <p>
          It depends on where you live. We drive one part of the county a day,
          so the van is full and the lettuce is not in it for long.
        </p>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-muted-foreground">
              <th scope="col" className="py-2 pr-4 font-normal">
                Where
              </th>
              <th scope="col" className="py-2 pr-4 font-normal">
                Day
              </th>
              <th scope="col" className="py-2 text-right font-normal whitespace-nowrap">
                Change it by
              </th>
            </tr>
          </thead>
          <tbody>
            {days.map((row) => (
              <tr key={row.area} className="border-b last:border-0">
                <td className="py-2 pr-4">{row.area}</td>
                <td className="py-2 pr-4 font-medium">{row.day}</td>
                <td className="py-2 text-right whitespace-nowrap tabular-nums">
                  {row.order}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </>
    ),
  },
  {
    id: "faq-skip",
    question: "Can I skip a week, or stop?",
    answer: (
      <p>
        Yes, both, from the link in any of our emails. Skip as many weeks as you
        like and pay nothing for them. If you stop, we keep your likes and
        dislikes for a year in case you come back.
      </p>
    ),
  },
  {
    id: "faq-hate",
    question: "What if I can't stand beetroot?",
    answer: (
      <p>
        Tell us up to five things you never want to see and we swap them for
        something else that is ripe. Beetroot is the most hated thing we grow.
        Celeriac is close behind.
      </p>
    ),
  },
  {
    id: "faq-inside",
    question: "What is in a box in the middle of winter?",
    answer: (
      <>
        <p>
          More than you&apos;d think. This is what went into the medium box last
          week, all of it from fields within 30 miles:
        </p>
        <p className="text-foreground">
          Potatoes, leeks, January King cabbage, carrots with the mud on,
          chestnut mushrooms, two kinds of squash, Bramley apples and a bag of
          winter salad from the tunnel.
        </p>
      </>
    ),
  },
  {
    id: "faq-home",
    question: "Do I have to be at home?",
    answer: (
      <p>
        No. Tell us where to leave it: the porch, a neighbour, behind the bins.
        The box is lined with wool and stays cold for about ten hours.
      </p>
    ),
  },
  {
    id: "faq-bad",
    question: "Something arrived bruised. What now?",
    answer: (
      <p>
        Send a photo by text to the number on your box. We take the price of
        that item off your next box, usually within the hour. You don&apos;t need to
        send anything back. Compost it with our apologies.
      </p>
    ),
  },
  {
    id: "faq-box",
    question: "What do I do with the empty box?",
    answer: (
      <p>
        Leave it out flat on your next delivery day and the driver takes it.
        Each one makes about twelve trips before it becomes mulch.
      </p>
    ),
  },
]
