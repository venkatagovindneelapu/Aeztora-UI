"use client";

import * as React from "react";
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
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

export default function DialogSaving() {
  const [open, setOpen] = React.useState(false);
  const [status, setStatus] = React.useState<"idle" | "saving" | "taken">("idle");
  const saving = status === "saving";

  function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = new FormData(event.currentTarget).get("name");
    setStatus("saving");
    // Stands in for your request. "atlas" is already in use.
    setTimeout(() => {
      setStatus(name === "atlas" ? "taken" : "idle");
      if (name !== "atlas") setOpen(false);
    }, 1200);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (saving) return;
        setOpen(next);
        setStatus("idle");
      }}
    >
      <DialogTrigger render={<Button variant="outline" />}>Rename project</DialogTrigger>
      <DialogContent>
        <form onSubmit={save} className="grid gap-4">
          <DialogHeader>
            <DialogTitle>Rename project</DialogTitle>
            <DialogDescription>Old links keep working and send people to the new name.</DialogDescription>
          </DialogHeader>
          <Field data-invalid={status === "taken"}>
            <FieldLabel htmlFor="project-name">Name</FieldLabel>
            <Input
              id="project-name"
              name="name"
              defaultValue="atlas"
              required
              readOnly={saving}
              aria-invalid={status === "taken"}
              onChange={() => setStatus("idle")}
            />
            {status === "taken" ? <FieldError>That name is in use. Try atlas-web.</FieldError> : null}
          </Field>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />} disabled={saving}>
              Cancel
            </DialogClose>
            <Button type="submit" disabled={saving}>
              {saving ? <Spinner data-icon="inline-start" /> : null}
              {saving ? "Saving" : "Rename"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
