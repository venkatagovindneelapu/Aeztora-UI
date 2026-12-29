"use client"

import * as React from "react"

import {
  Kanban,
  KanbanCard,
  KanbanColumn,
  KanbanCount,
  KanbanHeader,
  KanbanList,
  KanbanTitle,
} from "@/components/ui/kanban"

import { columns, firstBoard, tasks, you } from "./data"
import { Person } from "./person"
import type { Notify } from "./use-notes"

/** The columns lie straight on the tray, so the cards are the white sheets here. */
export function Board({ notify }: { notify: Notify }) {
  const [board, setBoard] = React.useState(firstBoard)

  return (
    <Kanban
      value={board}
      onValueChange={(next, move) => {
        setBoard(next)
        const column = columns.find((item) => item.id === move.to)
        if (move.from !== move.to)
          notify({
            who: you,
            kind: "board",
            text: `moved to ${column?.title}`,
            target: tasks[move.id].title,
          })
      }}
      className="m-0 w-full flex-1 gap-1 p-0"
    >
      {columns.map((column) => (
        <KanbanColumn
          key={column.id}
          value={column.id}
          label={column.title}
          className="rounded-lg bg-foreground/4 ring-0"
        >
          <KanbanHeader className="h-8 justify-between pr-2.5">
            <KanbanTitle>{column.title}</KanbanTitle>
            <KanbanCount />
          </KanbanHeader>
          <KanbanList empty="Drop a card here">
            {board[column.id].map((id) => {
              const task = tasks[id]
              return (
                <KanbanCard key={id} value={id} label={task.title} className="gap-3 rounded-md">
                  <p className="leading-snug font-medium text-pretty">{task.title}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted-foreground">{task.pages}</span>
                    <Person id={task.who} />
                  </div>
                </KanbanCard>
              )
            })}
          </KanbanList>
        </KanbanColumn>
      ))}
    </Kanban>
  )
}
