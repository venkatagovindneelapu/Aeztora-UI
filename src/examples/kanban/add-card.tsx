"use client";

import * as React from "react";
import { PlusIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Kanban,
  KanbanCard,
  KanbanColumn,
  KanbanCount,
  KanbanFooter,
  KanbanHeader,
  KanbanList,
  KanbanTitle,
} from "@/components/ui/kanban";

const columns = [
  { id: "pack", title: "To pack" },
  { id: "bag", title: "In the bag" },
];

export default function KanbanAddCard() {
  const [items, setItems] = React.useState<Record<string, string>>({
    a: "Passport and tickets",
    b: "Rain jacket",
    c: "Phone charger",
  });
  const [board, setBoard] = React.useState<Record<string, string[]>>({ pack: ["a", "b", "c"], bag: [] });
  const [adding, setAdding] = React.useState<string | null>(null);

  function add(column: string, form: FormData) {
    const title = String(form.get("title")).trim();
    if (!title) return setAdding(null);
    const id = crypto.randomUUID();
    setItems({ ...items, [id]: title });
    setBoard({ ...board, [column]: [...board[column], id] });
  }

  function remove(column: string, id: string) {
    setBoard({ ...board, [column]: board[column].filter((item) => item !== id) });
  }

  return (
    <Kanban value={board} onValueChange={setBoard} className="max-w-lg">
      {columns.map((column) => (
        <KanbanColumn key={column.id} value={column.id} label={column.title}>
          <KanbanHeader>
            <KanbanTitle>{column.title}</KanbanTitle>
            <KanbanCount />
          </KanbanHeader>
          <KanbanList empty="Drop things here">
            {board[column.id].map((id) => (
              <KanbanCard key={id} value={id} label={items[id]} className="group flex-row items-center py-1.5 pr-1.5">
                <span className="mr-auto">{items[id]}</span>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label={`Remove ${items[id]}`}
                  className="text-muted-foreground"
                  onClick={() => remove(column.id, id)}
                >
                  <XIcon />
                </Button>
              </KanbanCard>
            ))}
          </KanbanList>
          <KanbanFooter>
            {adding === column.id ? (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  add(column.id, new FormData(event.currentTarget));
                  event.currentTarget.reset();
                }}
              >
                <Input
                  autoFocus
                  name="title"
                  aria-label={`New card in ${column.title}`}
                  placeholder="Type a name, press Enter"
                  className="bg-background"
                  onBlur={() => setAdding(null)}
                  onKeyDown={(event) => event.key === "Escape" && setAdding(null)}
                />
              </form>
            ) : (
              <Button variant="ghost" onClick={() => setAdding(column.id)}>
                <PlusIcon data-icon="inline-start" />
                Add item
              </Button>
            )}
          </KanbanFooter>
        </KanbanColumn>
      ))}
    </Kanban>
  );
}
