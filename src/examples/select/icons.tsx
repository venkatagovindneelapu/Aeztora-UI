"use client";

import { CircleCheckIcon, CircleDashedIcon, CircleDotIcon, CircleIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const statuses = [
  { value: "backlog", label: "Backlog", icon: CircleDashedIcon },
  { value: "todo", label: "To do", icon: CircleIcon },
  { value: "progress", label: "In progress", icon: CircleDotIcon },
  { value: "done", label: "Done", icon: CircleCheckIcon },
];

export default function SelectIcons() {
  return (
    <Select defaultValue="progress">
      <SelectTrigger className="w-44" aria-label="Status">
        <SelectValue>
          {(value: string) => {
            const status = statuses.find((item) => item.value === value);
            if (!status) return "Status";
            return (
              <>
                <status.icon className="text-muted-foreground" />
                {status.label}
              </>
            );
          }}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {statuses.map((status) => (
            <SelectItem key={status.value} value={status.value}>
              <status.icon className="text-muted-foreground" />
              {status.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
