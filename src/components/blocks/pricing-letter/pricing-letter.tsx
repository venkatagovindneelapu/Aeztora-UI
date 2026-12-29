"use client"

import * as React from "react"
import { motion } from "motion/react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { QuantityStepper } from "@/components/ui/quantity-stepper"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { PRICE, signature, stampPhoto, writer, YEAR_MONTHS } from "./data"
import { Stamp } from "./stamp"

const dollars = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value)
const word = "-mx-1 rounded-sm px-1 font-semibold underline decoration-brand decoration-2 underline-offset-[0.28em] outline-none transition-colors hover:bg-brand/12 focus-visible:ring-3 focus-visible:ring-ring/50"

/** A price explained by a person. The two things a reader can change are words in the text. */
export function PricingLetter() {
  const [people, setPeople] = React.useState(3)
  const [yearly, setYearly] = React.useState(false)
  const calm = useReducedMotion()
  const each = people >= PRICE.largeFrom ? PRICE.eachLarge : PRICE.each
  const month = people * each
  const year = month * YEAR_MONTHS

  return (
    <section className="mx-auto w-full max-w-6xl px-3 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="relative">
      {/* The second sheet, under the letter. */}
      <div aria-hidden className="absolute inset-0 translate-y-2 rotate-[0.8deg] rounded-xl bg-muted ring-1 ring-foreground/10" />
      <div className="relative grid gap-x-14 gap-y-10 rounded-xl bg-card px-5 py-7 shadow-floating ring-1 ring-foreground/10 sm:p-10 lg:grid-cols-[minmax(0,1fr)_12rem] lg:p-14">
        {/* Where the paper was folded in three. */}
        <span aria-hidden className="absolute inset-x-0 top-1/3 border-t border-foreground/7" />
        <span aria-hidden className="absolute inset-x-0 top-2/3 border-t border-foreground/7" />

        <div className="relative flex items-start justify-between gap-6 lg:order-2 lg:block">
          <div className="text-sm leading-6 lg:hidden">
            <p className="font-semibold">Tallow</p>
            <p className="text-muted-foreground">9 Chandler Row, Whitby</p>
          </div>
          <Stamp value={yearly ? year : month} photo={stampPhoto} period={yearly ? "a year" : "a month"} />
          <dl className="mt-16 hidden gap-y-1.5 text-sm tabular-nums lg:grid">
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">People</dt><dd>{people}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Each</dt><dd>× {dollars(each)}</dd></div>
            <div className="flex justify-between gap-4 border-t border-foreground/40 pt-1.5"><dt className="text-muted-foreground">A month</dt><dd className="font-semibold">{dollars(month)}</dd></div>
            <div className="mt-4 flex justify-between gap-4"><dt className="text-muted-foreground">{yearly ? "Months you pay" : "Twelve months"}</dt><dd>× {yearly ? YEAR_MONTHS : 12}</dd></div>
            <div className="flex justify-between gap-4 border-t border-foreground/40 pt-1.5"><dt className="text-muted-foreground">A year</dt><dd className="font-semibold">{dollars(yearly ? year : month * 12)}</dd></div>
          </dl>
        </div>

        <div className="relative max-w-2xl text-lg leading-8 text-pretty sm:text-xl sm:leading-9">
          <p className="mb-10 hidden text-sm leading-6 lg:block">
            <span className="font-semibold">Tallow</span>
            <span className="block text-muted-foreground">9 Chandler Row, Whitby</span>
          </p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Dear shop owner, here is what it costs</h2>

          <p className="mt-8">
            Tallow does your books while you sell. There is one plan, because in seven years we never agreed on what to leave out of a cheaper one.
          </p>
          <div className="mt-6">
            It is <span className="font-semibold tabular-nums">{dollars(each)}</span> a month for each person who uses it. If there are{" "}
            <QuantityStepper label="People who use it" value={people} onValueChange={setPeople} min={1} max={40} size="default" className="mx-1 align-middle" />{" "}
            of you, that makes <span aria-live="polite" className="font-semibold tabular-nums">{dollars(month)}</span> a month.
          </div>
          <p className="mt-6">
            {yearly ? (
              <>
                You pay a year ahead, so two months are free: <span className="font-semibold tabular-nums">{dollars(year)}</span> a year instead of{" "}
                <span className="tabular-nums">{dollars(month * 12)}</span>. You can still{" "}
                <button type="button" onClick={() => setYearly(false)} className={word}>pay by the month</button>.
              </>
            ) : (
              <>
                If you would rather{" "}
                <button type="button" onClick={() => setYearly(true)} className={word}>pay a year ahead</button>, I take two months off. That is{" "}
                <span className="font-semibold tabular-nums">{dollars(year)}</span> instead of <span className="tabular-nums">{dollars(month * 12)}</span>.
              </>
            )}
          </p>
          <p className="mt-6">
            There is no fee to start, nothing per sale, and nobody will ring you up. If you leave, your books leave with you as plain spreadsheets, the same day.
          </p>
          <p className="mt-6">Try it for thirty days first. I do not need your card for that. If something is wrong, write to me. I answer before lunch.</p>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-8">
            <div>
              <svg role="img" aria-label="Signature of Esther Vale" viewBox="0 0 220 70" className="h-20 w-auto text-foreground" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                {signature.map((stroke, index) => (
                  <motion.path
                    key={stroke}
                    d={stroke}
                    initial={calm ? false : { pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: calm ? 0 : 0.28, delay: calm ? 0 : index * 0.26, ease: "easeInOut", opacity: { duration: 0.01, delay: calm ? 0 : index * 0.26 } }}
                  />
                ))}
              </svg>
              <div className="mt-3 flex items-center gap-3">
                <Avatar size="lg">
                  <AvatarImage src={writer.photo} alt="" />
                  <AvatarFallback>EV</AvatarFallback>
                </Avatar>
                <div className="text-sm leading-5">
                  <p className="font-medium">{writer.name}</p>
                  <p className="text-muted-foreground">{writer.role}</p>
                </div>
              </div>
            </div>
            <Button size="lg" className="h-11 px-5 max-sm:w-full" nativeButton={false} render={<a href="#start" />}>
              Start the thirty days
            </Button>
          </div>

          <p className="mt-10 border-t pt-5 text-base leading-7 text-muted-foreground">
            PS. From 21 people on it is $7 each, for all of you and not only for the new ones.
          </p>
        </div>
      </div>
      </div>
    </section>
  )
}
