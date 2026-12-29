import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const changes = [
  { kind: "New", title: "Saved views", text: "Keep a set of filters under a name and share it with the team. Each project remembers the last view you opened." },
  { kind: "New", title: "Keyboard triage", text: "Press J and K to move through the inbox, E to archive and A to assign. Press ? anywhere to see the full list." },
  { kind: "Better", title: "Faster search", text: "Results now appear while you type. Closed issues stay out of the way until you ask for them." },
  { kind: "Better", title: "Calmer email", text: "Updates from the same issue arrive as one message every hour instead of one for each comment." },
  { kind: "Fixed", title: "Time zones in exports", text: "CSV files use the time zone of the project, not the one of the person who made the export." },
  { kind: "Fixed", title: "Pasted tables", text: "Tables copied from a spreadsheet keep their columns when you paste them into a comment." },
];

export default function DialogScroll() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>See what changed</DialogTrigger>
      <DialogContent size="lg" className="max-h-[min(32rem,calc(100dvh-2rem))]">
        <DialogHeader>
          <DialogTitle>What changed in 4.2</DialogTitle>
          <DialogDescription>Released on 14 October. No action needed.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <ul className="flex flex-col gap-5">
            {changes.map((change) => (
              <li key={change.title} className="grid grid-cols-[4rem_1fr] items-start gap-x-3 gap-y-1">
                <Badge variant={change.kind === "New" ? "default" : "outline"}>{change.kind}</Badge>
                <p className="leading-5 font-medium">{change.title}</p>
                <p className="col-start-2 text-muted-foreground">{change.text}</p>
              </li>
            ))}
          </ul>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Read the full notes</DialogClose>
          <DialogClose render={<Button />}>Got it</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
