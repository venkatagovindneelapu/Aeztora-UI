"use client";

import * as React from "react";
import { EllipsisIcon } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { facePhoto } from "@/lib/sample-photos";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const people = [
  { name: "Mira Okafor", email: "mira@fieldnote.dev", initials: "MO", role: "Owner" },
  { name: "Tomas Lindqvist", email: "tomas@fieldnote.dev", initials: "TL", role: "Editor" },
  { name: "Priya Raman", email: "priya@fieldnote.dev", initials: "PR", role: "Viewer" },
];

export default function TableActions() {
  const [selected, setSelected] = React.useState<string[]>(["tomas@fieldnote.dev"]);
  const all = selected.length === people.length;

  return (
    <Table density="comfortable">
      <TableHeader>
        <TableRow>
          <TableHead className="w-8">
            <Checkbox
              aria-label="Select everyone"
              checked={all}
              indeterminate={selected.length > 0 && !all}
              onCheckedChange={(checked) => setSelected(checked ? people.map((person) => person.email) : [])}
            />
          </TableHead>
          <TableHead>Person</TableHead>
          <TableHead>Role</TableHead>
          <TableHead className="w-10">
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {people.map((person) => {
          const checked = selected.includes(person.email);
          return (
            <TableRow key={person.email} data-state={checked ? "selected" : undefined}>
              <TableCell>
                <Checkbox
                  aria-label={`Select ${person.name}`}
                  checked={checked}
                  onCheckedChange={(on) =>
                    setSelected(on ? [...selected, person.email] : selected.filter((email) => email !== person.email))
                  }
                />
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2.5">
                  <Avatar>
                    <AvatarImage src={facePhoto(person.name)} alt="" />
                    <AvatarFallback className="text-xs">{person.initials}</AvatarFallback>
                  </Avatar>
                  <div className="leading-tight">
                    <div className="font-medium">{person.name}</div>
                    <div className="text-xs text-muted-foreground">{person.email}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>{person.role}</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={<Button variant="ghost" size="icon-sm" aria-label={`Actions for ${person.name}`} />}
                  >
                    <EllipsisIcon />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-40">
                    <DropdownMenuItem>Change role</DropdownMenuItem>
                    <DropdownMenuItem>Copy email</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem variant="destructive">Remove</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
