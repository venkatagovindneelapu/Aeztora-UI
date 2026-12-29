"use client";

import * as React from "react";
import { LockIcon } from "lucide-react";
import {
  Kanban,
  KanbanCard,
  KanbanColumn,
  KanbanCount,
  KanbanHeader,
  KanbanList,
  KanbanTitle,
} from "@/components/ui/kanban";

const orders: Record<string, { customer: string; items: string; paid?: boolean }> = {
  "#1042": { customer: "Harbor & Pine", items: "12 tote bags" },
  "#1043": { customer: "Osprey Books", items: "40 bookmarks" },
  "#1039": { customer: "Kite & Co", items: "2 banners" },
  "#1040": { customer: "Lumen Dental", items: "300 cards" },
  "#1041": { customer: "Tidewater Rowing", items: "18 caps" },
  "#1031": { customer: "Fieldnote Labs", items: "6 posters", paid: true },
};

export default function KanbanLimits() {
  const [board, setBoard] = React.useState<Record<string, string[]>>({
    Queued: ["#1042", "#1043"],
    Printing: ["#1039", "#1040", "#1041"],
    Shipped: ["#1031"],
  });

  return (
    <Kanban value={board} onValueChange={setBoard}>
      {Object.keys(board).map((name) => (
        <KanbanColumn key={name} value={name} label={name}>
          <KanbanHeader>
            <KanbanTitle>{name}</KanbanTitle>
            <KanbanCount limit={name === "Printing" ? 2 : undefined} className="mr-1.5 ml-auto" />
          </KanbanHeader>
          <KanbanList>
            {board[name].map((id) => {
              const order = orders[id];
              return (
                <KanbanCard key={id} value={id} label={`Order ${id}`} disabled={order.paid} className="gap-0.5">
                  <div className="flex items-center gap-1.5 font-medium">
                    {order.customer}
                    {order.paid ? <LockIcon aria-label="Closed" className="ml-auto size-3.5 text-muted-foreground" /> : null}
                  </div>
                  <div className="text-xs text-muted-foreground tabular-nums">
                    {id}, {order.items}
                  </div>
                </KanbanCard>
              );
            })}
          </KanbanList>
        </KanbanColumn>
      ))}
    </Kanban>
  );
}
