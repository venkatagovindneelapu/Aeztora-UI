import { MoonIcon, SunIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { facePhoto } from "@/lib/sample-photos"

import type { Person } from "./team"

function clock(minute: number, timeZone: string) {
  const time = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  }).format(minute)
  const hour = Number(time.slice(0, 2))
  return { time, day: hour >= 7 && hour < 19 }
}

export function PersonCell({
  person,
  minute,
}: {
  person: Person
  minute: number | null
}) {
  const now = minute === null ? null : clock(minute, person.timeZone)
  const Icon = now?.day ? SunIcon : MoonIcon

  return (
    <li className="flex gap-4 border-r border-b p-5 max-sm:first:border-t sm:flex-col sm:gap-5 sm:p-6 sm:max-lg:nth-[-n+2]:border-t lg:nth-[-n+4]:border-t">
      <Avatar size="xl" shape="square">
        <AvatarImage src={facePhoto(person.name)} alt="" />
        <AvatarFallback>{person.initials}</AvatarFallback>
      </Avatar>
      <div className="flex min-w-0 flex-1 flex-col text-sm">
        <h3 className="text-base font-medium">{person.name}</h3>
        <p className="text-muted-foreground">{person.role}</p>
        <p className="mt-3 text-pretty sm:mb-5">
          <span className="text-muted-foreground">Ask about </span>
          {person.ask.charAt(0).toLowerCase() + person.ask.slice(1)}
        </p>
        <p className="mt-3 flex min-h-5 items-center gap-1.5 text-muted-foreground tabular-nums sm:mt-auto">
          {now ? (
            <>
              <Icon aria-hidden className="size-3.5" />
              {now.time} in {person.city}
            </>
          ) : (
            person.city
          )}
        </p>
      </div>
    </li>
  )
}
