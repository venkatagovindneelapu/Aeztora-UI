"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { StackedTable, type StackedColumn } from "@/components/ui/stacked-table";
import { facePhoto } from "@/lib/sample-photos";

type Guest = { id: string; name: string; room: string; nights: number; paid: number; state: "Here" | "Arriving" | "Left" };

const guests: Guest[] = [
  { id: "1", name: "Marguerite Roy", room: "Loft 4", nights: 3, paid: 486, state: "Here" },
  { id: "2", name: "Hamza Idrissi", room: "Garden 1", nights: 2, paid: 268, state: "Arriving" },
  { id: "3", name: "Zofia Lis", room: "Sea 7", nights: 6, paid: 1140, state: "Here" },
  { id: "4", name: "Callum Reid", room: "Garden 2", nights: 1, paid: 134, state: "Left" },
];

const tone = { Here: "success", Arriving: "brand", Left: "secondary" } as const;

const columns: StackedColumn<Guest>[] = [
  {
    id: "name",
    header: "Guest",
    place: "title",
    width: "minmax(0,1.6fr)",
    sortBy: (row) => row.name,
    cell: (row) => (
      <span className="flex min-w-0 items-center gap-2">
        <Avatar size="sm">
          <AvatarImage src={facePhoto(row.name)} alt="" />
          <AvatarFallback>{row.name[0]}</AvatarFallback>
        </Avatar>
        <span className="truncate font-medium">{row.name}</span>
      </span>
    ),
  },
  { id: "state", header: "State", place: "corner", width: "6.5rem", cell: (row) => <Badge variant={tone[row.state]} dot>{row.state}</Badge> },
  { id: "room", header: "Room", cell: (row) => row.room },
  { id: "nights", header: "Nights", place: "hidden", align: "end", width: "5.5rem", sortBy: (row) => row.nights, cell: (row) => row.nights },
  { id: "paid", header: "Paid", align: "end", width: "6rem", sortBy: (row) => row.paid, cell: (row) => `€${row.paid.toLocaleString("en-US")}` },
];

export default function StackedTableDemo() {
  return <StackedTable label="Guests" columns={columns} rows={guests} defaultSort={{ id: "name", down: false }} className="max-w-2xl" />;
}
