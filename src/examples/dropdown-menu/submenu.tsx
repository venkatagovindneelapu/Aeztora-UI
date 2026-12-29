import { ArchiveIcon, CalendarIcon, CircleDashedIcon, EllipsisIcon, FlagIcon, LinkIcon, UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function DropdownMenuSubmenu() {
  return (
    <div className="flex w-full max-w-sm items-center gap-2 rounded-lg border bg-card py-1.5 pr-1.5 pl-3 text-sm shadow-raised">
      <CircleDashedIcon className="size-4 shrink-0 text-muted-foreground" />
      <span className="min-w-0 flex-1 truncate">Long reports stop at page 40</span>
      <span className="text-xs text-muted-foreground tabular-nums">NW-214</span>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label="Issue actions" />}>
          <EllipsisIcon />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuItem>
            <UserIcon />
            Assign to
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <FlagIcon />
              Priority
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              {["Urgent", "High", "Medium", "Low"].map((level, i) => (
                <DropdownMenuItem key={level}>
                  {level}
                  <DropdownMenuShortcut>{i + 1}</DropdownMenuShortcut>
                </DropdownMenuItem>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <CalendarIcon />
              Due date
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>Tomorrow</DropdownMenuItem>
              <DropdownMenuItem>End of this week</DropdownMenuItem>
              <DropdownMenuItem>In two weeks</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Pick a date</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <LinkIcon />
            Copy link
          </DropdownMenuItem>
          <DropdownMenuItem disabled>
            <ArchiveIcon />
            Archive
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
