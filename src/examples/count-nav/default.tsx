"use client";

import * as React from "react";
import { AnchorIcon, CircleHelpIcon, PauseIcon, PlayIcon, ShipIcon, TicketIcon, UmbrellaIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CountNav, CountNavItem, CountNavLabel } from "@/components/ui/count-nav";

type Name = "bookings" | "boarding" | "aboard" | "questions" | "lost";

const first: Record<Name, number> = { bookings: 184, boarding: 36, aboard: 97, questions: 5, lost: 2 };
/** What happens at the ferry office, one step at a time. */
const events: Partial<Record<Name, number>>[] = [
  { bookings: 2 },
  { boarding: -4, aboard: 4 },
  { questions: 1 },
  { bookings: 1 },
  { boarding: -7, aboard: 7 },
  { lost: 1 },
  { bookings: 3, boarding: 3 },
  { questions: 2 },
];

export default function CountNavDemo() {
  const [counts, setCounts] = React.useState(first);
  const [step, setStep] = React.useState(0);
  const [running, setRunning] = React.useState(true);
  const going = running && step < 40;

  React.useEffect(() => {
    if (!going) return;
    const timer = setTimeout(() => {
      const event = events[step % events.length];
      setCounts((now) => Object.fromEntries(Object.entries(now).map(([name, count]) => [name, Math.max(0, count + (event[name as Name] ?? 0))])) as Record<Name, number>);
      setStep(step + 1);
    }, 1800);
    return () => clearTimeout(timer);
  }, [going, step]);

  return (
    <div className="w-full max-w-72 rounded-xl bg-muted p-1 ring-1 ring-foreground/5">
      <div className="flex h-10 items-center gap-2 pr-1 pl-3 text-sm">
        <span className="font-medium">Holm ferry office</span>
        <Button variant="ghost" size="icon-sm" className="ml-auto" aria-label={going ? "Pause the numbers" : "Let the numbers run"} onClick={() => { setRunning(!going); if (step >= 40) setStep(0); }}>
          {going ? <PauseIcon /> : <PlayIcon />}
        </Button>
      </div>
      <div className="rounded-lg bg-card p-2 shadow-raised ring-1 ring-foreground/10">
        <CountNav defaultValue="boarding" label="Ferry office">
          <CountNavLabel>11:30 to Holm</CountNavLabel>
          <CountNavItem value="bookings" count={counts.bookings} icon={<TicketIcon />}>Bookings</CountNavItem>
          <CountNavItem value="boarding" count={counts.boarding} icon={<AnchorIcon />}>On the quay</CountNavItem>
          <CountNavItem value="aboard" count={counts.aboard} icon={<ShipIcon />}>On board</CountNavItem>
          <CountNavLabel>Desk</CountNavLabel>
          <CountNavItem value="questions" count={counts.questions} icon={<CircleHelpIcon />}>Questions</CountNavItem>
          <CountNavItem value="lost" count={counts.lost} icon={<UmbrellaIcon />}>Lost and found</CountNavItem>
        </CountNav>
      </div>
    </div>
  );
}
