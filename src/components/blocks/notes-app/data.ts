export type Note = {
  id: string
  title: string
  /** Plain text with a few marks: ## for a heading, - for a list, - [ ] for a task, > for a quote, **bold**, _italic_ and `code`. */
  body: string
  tags: string[]
  /** Written out, so the page never has to read the clock. */
  edited: string
  pinned?: boolean
}

/** The colour is only a small square next to the word. */
export const tagColors: Record<string, string> = {
  Episodes: "var(--chart-1)",
  Interviews: "var(--chart-3)",
  Studio: "var(--chart-2)",
  Ideas: "var(--chart-5)",
  Money: "var(--chart-4)",
}

export const colorOf = (tag: string) => tagColors[tag] ?? "var(--muted-foreground)"

export const firstNotes: Note[] = [
  {
    id: "lamp",
    title: "Episode 14: the last lamp keeper",
    tags: ["Episodes", "Interviews"],
    edited: "Today, 9:20 AM",
    pinned: true,
    body: `Open on the sound of the stairs. **212 steps**, counted out loud, and then the wind at the top.

## The shape of it
- Cold open: the climb, 40 seconds, no music
- Act one: how the job worked, told by Runa
- Act two: the night the lamp failed in 1978
- Close on the lamp, turning by itself

> I was never lonely up there. I was only ever early for the next ship.

## Before Thursday
- [x] Clear the archive tape with the harbour museum
- [x] Book the ferry for two people and one flight case
- [ ] Ask Runa for the name of the supply boat
- [ ] Record two minutes of the empty lamp room
- [ ] Send Idris the rough cut

## Loose ends
Check the date of the storm. Runa says _November_, the logbook says _October_. The tape is filed under \`HM-78-114\`, side B, from minute 31.`,
  },
  {
    id: "idris",
    title: "Questions for Idris Falk",
    tags: ["Interviews"],
    edited: "Today, 8:05 AM",
    pinned: true,
    body: `He repaired the lamp in 1979 and never told anybody how. Keep it slow, he answers after the pause.

## Start easy
1. What was in the toolbox?
2. Who carried it up?

## Then
- [ ] What did you hear before you saw it?
- [ ] Why did the report leave out the glass?
- [ ] Would you go up again?

> Do not ask about his brother before the coffee is finished.`,
  },
  {
    id: "wind",
    title: "Microphones that survive wind",
    tags: ["Studio"],
    edited: "Yesterday",
    body: `Tested on the pier, 14 metres a second, same sentence five times.

## Results
- **Short shotgun, two covers:** clean up to 12 metres a second
- **Clip on, under a scarf:** warm, a little boxy, never fails
- **Handheld:** only with a back to the wind

Take the clip on and one spare. Leave the boom at home.`,
  },
  {
    id: "budget",
    title: "Island trip, what it costs",
    tags: ["Money", "Episodes"],
    edited: "Yesterday",
    body: `Two people, three nights. The ferry is the big one.

- Ferry with the car: 186
- Rooms above the bakery: 240
- Food: 110
- Tape transfer at the museum: 45

**Total: 581.** We have 600 for this episode.

- [x] Ask the museum for an invoice
- [ ] Move 19 to the next episode`,
  },
  {
    id: "ideas",
    title: "Not episodes yet",
    tags: ["Ideas"],
    edited: "Monday",
    body: `Things that are only a sentence so far.

- The man who tunes the bells of four villages
- A radio station with one listener
- Who paints the lines on the road at night?
- The last form that still needs carbon paper

> If it still sounds good on a Sunday, it is an episode.`,
  },
  {
    id: "runa",
    title: "First call with Runa",
    tags: ["Interviews", "Episodes"],
    edited: "Monday",
    body: `42 minutes, very bad line. She laughs before the sad parts.

## What she said
She kept the log from 1961 to 1989 and still knows the wind by the sound of the gutter.

- Best detail: warm milk on the lamp housing
- She has **eleven photographs** and will bring them
- She does not want her street named`,
  },
  {
    id: "rules",
    title: "Rules for the small studio",
    tags: ["Studio"],
    edited: "February 26",
    body: `- Fridge off before recording, _on_ again after
- No paper on the table, it sounds like rain
- Save as \`date-name-take\`, every time

## Before you leave
- [ ] Lamp off
- [ ] Door, twice`,
  },
]
