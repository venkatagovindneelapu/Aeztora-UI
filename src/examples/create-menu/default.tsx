"use client";

import * as React from "react";
import { CalendarPlusIcon, FileTextIcon, ReceiptTextIcon, UserRoundPlusIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { CreateMenu, type CreateMenuItem } from "@/components/ui/create-menu";

const items: CreateMenuItem[] = [
  { value: "quote", label: "Quote", detail: "Prices before the work starts", icon: <FileTextIcon />, shortcut: "q" },
  { value: "invoice", label: "Invoice", detail: "From a quote or an empty page", icon: <ReceiptTextIcon />, shortcut: "i" },
  { value: "visit", label: "Visit", detail: "A day and a time at the house", icon: <CalendarPlusIcon />, shortcut: "v" },
  { value: "client", label: "Client", detail: "Name, address and phone", icon: <UserRoundPlusIcon />, shortcut: "c" },
];

type Row = { id: number; kind: string; name: string; note: string };
const first: Row[] = [
  { id: 1, kind: "invoice", name: "Invoice 318", note: "Hedda Lund, $2,460" },
  { id: 2, kind: "visit", name: "Visit, Thursday 9:00", note: "Mill Road 14, leaking gutter" },
  { id: 3, kind: "quote", name: "Quote 122", note: "Slate roof, back side" },
  { id: 4, kind: "client", name: "Omar Haddad", note: "Harbour Street 3" },
];
const drafts: Record<string, [string, string]> = {
  quote: ["Quote 123", "Draft, no prices yet"],
  invoice: ["Invoice 319", "Draft, no client yet"],
  visit: ["New visit", "Pick a day"],
  client: ["New client", "Add a name"],
};

export default function CreateMenuDemo() {
  const [rows, setRows] = React.useState(first);

  return (
    <div className="h-72 w-full max-w-md overflow-hidden rounded-xl bg-card text-sm shadow-raised ring-1 ring-foreground/10">
      <div className="flex h-14 items-center justify-between gap-3 border-b px-4">
        <p className="font-semibold tracking-tight">Roof and Gutter</p>
        <CreateMenu
          items={items}
          align="end"
          onCreate={(kind) => setRows([{ id: rows.length + 1, kind, name: drafts[kind][0], note: drafts[kind][1] }, ...rows])}
        />
      </div>
      <ul>
        <AnimatePresence initial={false}>
          {rows.slice(0, 4).map((row) => (
            <motion.li key={row.id} layout="position" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="flex h-14 items-center gap-3 border-b px-4 last:border-0">
              <span className="text-muted-foreground [&_svg]:size-4">{items.find((item) => item.value === row.kind)?.icon}</span>
              <span className="grid min-w-0 leading-tight">
                <span className="truncate font-medium">{row.name}</span>
                <span className="truncate text-muted-foreground">{row.note}</span>
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
