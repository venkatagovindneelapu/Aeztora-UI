import { BellIcon, CheckIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { facePhoto } from "@/lib/sample-photos";
import { BentoCell, BentoContent, BentoGrid, BentoMedia, BentoText, BentoTitle } from "@/components/ui/bento-grid";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Pattern } from "@/components/ui/pattern";

const piece = "rounded-lg bg-card shadow-raised ring-1 ring-foreground/10";

export default function BentoGridCard() {
  return (
    <BentoGrid look="card" columns={3} className="max-w-2xl [--bento-row:--spacing(52)]">
      <BentoCell colSpan={2}>
        <BentoMedia className="items-center justify-center p-4">
          <Pattern variant="dots" fade="edges" />
          <div className={`${piece} flex w-full max-w-72 items-center gap-3 p-2.5`}>
            <Avatar>
              <AvatarImage src={facePhoto("Ines Marchetti")} alt="" />
              <AvatarFallback>IM</AvatarFallback>
            </Avatar>
            <p className="min-w-0 flex-1 leading-snug">
              <span className="block truncate font-medium">Ines Marchetti paid</span>
              <span className="block truncate text-muted-foreground">Invoice 2041, $1,840.00</span>
            </p>
            <CheckIcon aria-hidden className="size-4 text-success" />
          </div>
        </BentoMedia>
        <BentoContent>
          <BentoTitle>Know the minute money lands</BentoTitle>
          <BentoText>One line, with the name and the amount.</BentoText>
        </BentoContent>
      </BentoCell>

      <BentoCell>
        <BentoMedia className="items-center justify-center p-4">
          <Pattern variant="grid" fade="edges" />
          <KbdGroup className={`${piece} p-2`}>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </BentoMedia>
        <BentoContent>
          <BentoTitle>Jump anywhere</BentoTitle>
          <BentoText>Every invoice is two keys away.</BentoText>
        </BentoContent>
      </BentoCell>

      <BentoCell>
        <BentoMedia className="items-center justify-center p-4">
          <Pattern variant="diagonal" fade="edges" />
          <span className={`${piece} flex size-11 items-center justify-center`}>
            <BellIcon aria-hidden className="size-5" />
          </span>
        </BentoMedia>
        <BentoContent>
          <BentoTitle>Nudges, not nagging</BentoTitle>
          <BentoText>Three polite reminders, then it stops.</BentoText>
        </BentoContent>
      </BentoCell>

      <BentoCell colSpan={2}>
        <BentoMedia className="justify-center gap-2 p-4">
          {[
            { name: "Paid", share: 72, tone: "bg-foreground" },
            { name: "Due", share: 21, tone: "bg-foreground/45" },
            { name: "Late", share: 7, tone: "bg-foreground/20" },
          ].map((row) => (
            <div key={row.name} className="flex items-center gap-3 tabular-nums">
              <span className="w-9 font-medium">{row.name}</span>
              <span className="h-2 flex-1 rounded-xs bg-foreground/8">
                <span className={`block h-full rounded-xs ${row.tone}`} style={{ width: `${row.share}%` }} />
              </span>
              <span className="w-8 text-right text-muted-foreground">{row.share}%</span>
            </div>
          ))}
        </BentoMedia>
        <BentoContent>
          <BentoTitle>See what is still out</BentoTitle>
          <BentoText>Paid, due and late, as shares of this month.</BentoText>
        </BentoContent>
      </BentoCell>
    </BentoGrid>
  );
}
