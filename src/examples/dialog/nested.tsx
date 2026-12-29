import { PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const tokens = [
  { name: "Deploy script", used: "Used 4 minutes ago" },
  { name: "Staging worker", used: "Used yesterday" },
  { name: "Zapier", used: "Never used" },
];

export default function DialogNested() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Access tokens</DialogTrigger>
      <DialogContent size="lg">
        <DialogHeader>
          <DialogTitle>Access tokens</DialogTitle>
          <DialogDescription>Scripts use these to act on your behalf.</DialogDescription>
        </DialogHeader>
        <ul className="divide-y rounded-lg border">
          {tokens.map((token) => (
            <li key={token.name} className="flex items-center justify-between gap-3 px-3 py-2.5">
              <span className="font-medium">{token.name}</span>
              <span className="text-muted-foreground">{token.used}</span>
            </li>
          ))}
        </ul>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Done</DialogClose>
          <Dialog>
            <DialogTrigger render={<Button />}>
              <PlusIcon data-icon="inline-start" />
              New token
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New token</DialogTitle>
                <DialogDescription>You will see the token once. Keep it somewhere safe.</DialogDescription>
              </DialogHeader>
              <Field>
                <FieldLabel htmlFor="token-name">Name</FieldLabel>
                <Input id="token-name" placeholder="Nightly backup" />
              </Field>
              <DialogFooter>
                <DialogClose render={<Button variant="outline" />}>Back</DialogClose>
                <DialogClose render={<Button />}>Create token</DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
