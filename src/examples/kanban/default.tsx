"use client";

import * as React from "react";
import { CircleCheckIcon, CircleDashedIcon, CircleDotIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Kanban,
  KanbanCard,
  KanbanColumn,
  KanbanCount,
  KanbanHeader,
  KanbanList,
  KanbanTitle,
} from "@/components/ui/kanban";
import { facePhoto } from "@/lib/sample-photos";

const columns = [
  { id: "todo", title: "To do", icon: <CircleDashedIcon className="text-muted-foreground" /> },
  { id: "doing", title: "In progress", icon: <CircleDotIcon className="text-warning" /> },
  { id: "done", title: "Done", icon: <CircleCheckIcon className="text-success" /> },
];

const tasks: Record<string, { title: string; tag: string; owner: string }> = {
  "WEB-41": { title: "Write the empty state for search", tag: "Copy", owner: "Mira Okafor" },
  "WEB-38": { title: "Checkout fails when the postcode has a space", tag: "Bug", owner: "Tomas Lind" },
  "WEB-44": { title: "Add a print style to invoices", tag: "Design", owner: "Priya Raman" },
  "WEB-29": { title: "Move uploads to the new storage bucket", tag: "Backend", owner: "Jonas Weber" },
  "WEB-33": { title: "Shorten the sign-up form to three fields", tag: "Design", owner: "Mira Okafor" },
  "WEB-21": { title: "Rate limit password resets", tag: "Backend", owner: "Tomas Lind" },
};

export default function KanbanDemo() {
  const [board, setBoard] = React.useState<Record<string, string[]>>({
    todo: ["WEB-41", "WEB-38", "WEB-44"],
    doing: ["WEB-29", "WEB-33"],
    done: ["WEB-21"],
  });

  return (
    <Kanban value={board} onValueChange={setBoard}>
      {columns.map((column) => (
        <KanbanColumn key={column.id} value={column.id} label={column.title}>
          <KanbanHeader>
            <KanbanTitle>
              {column.icon}
              {column.title}
            </KanbanTitle>
            <KanbanCount />
          </KanbanHeader>
          <KanbanList>
            {board[column.id].map((id) => (
              <KanbanCard key={id} value={id} label={tasks[id].title}>
                <p className="leading-snug font-medium">{tasks[id].title}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Badge variant="outline">{tasks[id].tag}</Badge>
                  <span className="tabular-nums">{id}</span>
                  <Avatar size="sm" className="ml-auto">
                    <AvatarImage src={facePhoto(tasks[id].owner)} alt={tasks[id].owner} />
                    <AvatarFallback className="text-[0.625rem]">{tasks[id].owner.replace(/(\w)\w* (\w)\w*/, "$1$2")}</AvatarFallback>
                  </Avatar>
                </div>
              </KanbanCard>
            ))}
          </KanbanList>
        </KanbanColumn>
      ))}
    </Kanban>
  );
}
