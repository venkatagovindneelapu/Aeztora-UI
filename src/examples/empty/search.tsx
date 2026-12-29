"use client";

import * as React from "react";
import { SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Tray, TraySheet } from "@/components/ui/tray";

const people = ["Elif Demir", "Hana Sato", "Jonas Lindqvist", "Maya Okafor"];

export default function EmptySearch() {
  const [query, setQuery] = React.useState("Marta");
  const found = people.filter((name) => name.toLowerCase().includes(query.toLowerCase()));

  return (
    <Tray className="w-full max-w-sm">
      <InputGroup className="bg-card">
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput aria-label="Search people" value={query} onChange={(event) => setQuery(event.target.value)} />
      </InputGroup>
      <TraySheet className="flex min-h-44 flex-col p-1">
        {found.map((name) => (
          <p key={name} className="px-3 py-2.5">{name}</p>
        ))}
        {found.length === 0 ? (
          <Empty size="sm">
            <EmptyHeader>
              <EmptyTitle>No one called “{query}”</EmptyTitle>
              <EmptyDescription>Check the spelling, or search by email instead.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button variant="outline" size="sm" onClick={() => setQuery("")}>Clear search</Button>
            </EmptyContent>
          </Empty>
        ) : null}
      </TraySheet>
    </Tray>
  );
}
