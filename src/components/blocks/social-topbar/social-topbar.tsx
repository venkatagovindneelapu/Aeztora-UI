"use client"

import * as React from "react"
import { motion } from "motion/react"
import { BellIcon, BookmarkIcon, LogOutIcon, PlusIcon, SearchIcon, UserRoundIcon, UsersRoundIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { facePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import { me, phonePlaces, places, type Place } from "./data"
import { Search } from "./search"

function Mark() {
  return (
    <a href="#feed" aria-label="Skerrow, to your feed" className="flex shrink-0 items-center gap-2 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
      <svg viewBox="0 0 32 32" aria-hidden className="size-8 rounded-lg">
        <rect width="32" height="32" className="fill-brand" />
        <path d="M7 18.5 12.2 11l3.6 4.6 2.6-3.4L25 18.5z" className="fill-brand-foreground" />
        <path d="M7 22.5c1.5 0 1.5 1 3 1s1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1" className="fill-none stroke-brand-foreground" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <span className="font-heading text-lg font-semibold tracking-tight max-lg:sr-only max-md:not-sr-only">Skerrow</span>
    </a>
  )
}

function Fresh({ count, className }: { count?: number; className?: string }) {
  if (!count) return null
  return (
    <span className={cn("flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[0.625rem] font-semibold text-brand-foreground tabular-nums", className)}>
      {count}
      <span className="sr-only"> new</span>
    </span>
  )
}

/** The soft marker rests on the open page and follows the pointer or the focus. */
function Tabs({ current }: { current: string }) {
  const [over, setOver] = React.useState<string>()
  const still = useReducedMotion()
  const marked = over ?? current
  return (
    <nav aria-label="Main" className="hidden md:block" onPointerLeave={() => setOver(undefined)} onBlur={() => setOver(undefined)}>
      <ul className="flex items-center">
        {places.map(({ path, name, icon: Icon, fresh }) => {
          const here = path === current
          return (
            <li key={path} className="relative">
              {marked === path ? (
                <motion.span layoutId={still ? undefined : "social-marker"} transition={{ type: "spring", bounce: 0.15, duration: 0.35 }} className="absolute inset-0 rounded-lg bg-muted" />
              ) : null}
              <a
                href={`#${path}`}
                aria-current={here ? "page" : undefined}
                onPointerEnter={() => setOver(path)}
                onFocus={() => setOver(path)}
                className={cn(
                  "relative flex h-9 items-center gap-2 rounded-lg px-3 text-sm font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
                  here ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon aria-hidden className={cn("size-4.5", here && "fill-brand/25 text-brand")} />
                <span className="max-lg:sr-only">{name}</span>
                <Fresh count={here ? undefined : fresh} />
              </a>
              {here ? <span aria-hidden className="absolute inset-x-3 -bottom-2.5 h-0.5 rounded-full bg-brand" /> : null}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function PhoneTab({ place, current }: { place: Place; current: string }) {
  const here = place.path === current
  const Icon = place.icon
  return (
    <a
      href={`#${place.path}`}
      aria-current={here ? "page" : undefined}
      className={cn(
        "relative flex h-14 flex-col items-center justify-center gap-0.5 rounded-lg text-[0.6875rem] font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
        here ? "text-foreground" : "text-muted-foreground"
      )}
    >
      <Icon aria-hidden className={cn("size-5", here && "fill-brand/25 text-brand")} />
      {place.name}
      <Fresh count={here ? undefined : place.fresh} className="absolute top-1.5 left-1/2 ml-1" />
    </a>
  )
}

export function SocialTopbar({
  current = "feed",
}: {
  /** The path of the open page: feed, explore, community, messages, activity or profile. */
  current?: string
}) {
  return (
    <>
      <header className="sticky top-0 z-40 border-b bg-background">
        <div className="mx-auto grid h-14 max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-6 md:grid-cols-[1fr_auto_1fr] lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Mark />
            <Search className="w-full max-w-60 max-md:hidden" />
          </div>
          <Tabs current={current} />
          <div className="flex items-center justify-end gap-1.5">
            <Button variant="ghost" size="icon-lg" aria-label="Search" nativeButton={false} render={<a href="#explore" />} className="md:hidden">
              <SearchIcon />
            </Button>
            <Button variant="brand" size="lg" nativeButton={false} render={<a href="#create" />} className="mr-1 px-3 max-md:hidden">
              <PlusIcon />
              New post
            </Button>
            <Button
              variant="ghost"
              size="icon-lg"
              nativeButton={false}
              render={<a href="#activity" aria-current={current === "activity" ? "page" : undefined} />}
              className={cn("relative", current === "activity" && "bg-muted text-brand")}
            >
              <BellIcon className="size-4.5" />
              <span className="sr-only">Activity</span>
              <Fresh count={current === "activity" ? undefined : 5} className="absolute -top-0.5 -right-0.5" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Your account"
                className={cn(
                  "flex size-9 items-center justify-center rounded-full outline-none ring-2 ring-transparent transition-shadow hover:ring-foreground/15 focus-visible:ring-3 focus-visible:ring-ring/50",
                  current === "profile" && "ring-brand"
                )}
              >
                <Avatar>
                  <AvatarImage src={facePhoto(me.name)} alt="" />
                  <AvatarFallback>{me.initials}</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <div className="px-2 py-1.5 leading-snug">
                  <p className="text-sm font-medium">{me.name}</p>
                  <p className="text-xs text-muted-foreground">{me.handle}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuLinkItem href="#profile">
                  <UserRoundIcon />
                  Your page
                </DropdownMenuLinkItem>
                <DropdownMenuLinkItem href="#community" className="md:hidden">
                  <UsersRoundIcon />
                  Community
                </DropdownMenuLinkItem>
                <DropdownMenuLinkItem href="#explore">
                  <BookmarkIcon />
                  Saved posts
                </DropdownMenuLinkItem>
                <DropdownMenuSeparator />
                <DropdownMenuLinkItem href="#join">
                  <LogOutIcon />
                  Sign out
                </DropdownMenuLinkItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>
      <nav aria-label="Main, phone" className="fixed inset-x-0 bottom-0 z-40 border-t bg-background px-2 pb-[env(safe-area-inset-bottom)] md:hidden">
        <ul className="grid grid-cols-5 items-center">
          <li>
            <PhoneTab place={phonePlaces[0]} current={current} />
          </li>
          <li>
            <PhoneTab place={phonePlaces[1]} current={current} />
          </li>
          <li className="flex justify-center">
            <a href="#create" aria-label="New post" className="flex size-11 items-center justify-center rounded-lg bg-brand text-brand-foreground shadow-control outline-none transition-transform focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95">
              <PlusIcon aria-hidden className="size-5" />
            </a>
          </li>
          <li>
            <PhoneTab place={phonePlaces[2]} current={current} />
          </li>
          <li>
            <PhoneTab place={phonePlaces[3]} current={current} />
          </li>
        </ul>
      </nav>
    </>
  )
}
