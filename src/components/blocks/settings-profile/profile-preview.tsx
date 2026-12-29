"use client"

import * as React from "react"
import { ClockIcon, EyeOffIcon, LinkIcon, MailIcon, PhoneIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tray, TrayAction, TrayFooter, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray"

import { initials, zones, type Audience, type Profile } from "./data"
import { useLocalTime } from "./use-local-time"

type Viewer = "visitor" | "teammate"

/** The card other people get, redrawn while you type. */
export function ProfilePreview({ profile }: { profile: Profile }) {
  const [viewer, setViewer] = React.useState<Viewer>("teammate")
  const time = useLocalTime(profile.zone)
  const city = zones.find((zone) => zone.value === profile.zone)?.label

  const canSee = (audience: Audience) =>
    audience === "everyone" || (audience === "team" && viewer === "teammate")

  const rows = [
    { icon: ClockIcon, text: time ? `${time} in ${city}` : city, show: true },
    { icon: MailIcon, text: profile.email, show: canSee(profile.emailFor) },
    { icon: PhoneIcon, text: profile.phone, show: canSee(profile.phoneFor) },
    ...profile.links.map((link) => ({
      icon: LinkIcon,
      text: link.replace(/^https?:\/\//, ""),
      show: true,
    })),
  ].filter((row) => row.text?.trim())
  const hidden = rows.filter((row) => !row.show).length

  return (
    <Tray className="[--tray-inset:--spacing(4)]">
      <TrayHeader>
        <TrayTitle>Preview</TrayTitle>
        <TrayAction>
          <ToggleGroup
            required
            size="sm"
            variant="tray"
            className="bg-transparent p-0 ring-0"
            aria-label="Preview as"
            value={[viewer]}
            onValueChange={(value) => setViewer(value[0] as Viewer)}
          >
            <ToggleGroupItem value="visitor">Visitor</ToggleGroupItem>
            <ToggleGroupItem value="teammate">Teammate</ToggleGroupItem>
          </ToggleGroup>
        </TrayAction>
      </TrayHeader>
      <TraySheet>
        <Avatar size="xl">
          {profile.photo ? <AvatarImage src={profile.photo} alt="" /> : null}
          <AvatarFallback>{initials(profile.name) || "?"}</AvatarFallback>
        </Avatar>
        <p className="mt-3 text-base leading-snug font-semibold wrap-anywhere">
          {profile.name || "Your name"}
          {profile.pronouns ? (
            <span className="ml-1.5 text-sm font-normal text-muted-foreground">
              {profile.pronouns}
            </span>
          ) : null}
        </p>
        <p className="mt-0.5 text-muted-foreground">{profile.title}</p>
        {profile.bio ? (
          <p className="mt-3 leading-normal text-pretty wrap-anywhere">{profile.bio}</p>
        ) : null}
        <ul className="mt-4 grid gap-2 border-t pt-4">
          {rows
            .filter((row) => row.show)
            .map((row, i) => (
              <li key={i} className="flex min-w-0 items-center gap-2.5">
                <row.icon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                <span className="truncate tabular-nums">{row.text}</span>
              </li>
            ))}
        </ul>
      </TraySheet>
      <TrayFooter>
        {hidden ? (
          <>
            <EyeOffIcon aria-hidden className="size-3.5 shrink-0" />
            {hidden === 1 ? "1 detail is hidden" : `${hidden} details are hidden`} from{" "}
            {viewer === "visitor" ? "visitors" : "teammates"}
          </>
        ) : (
          `${viewer === "visitor" ? "Visitors" : "Teammates"} see everything you added`
        )}
      </TrayFooter>
    </Tray>
  )
}
