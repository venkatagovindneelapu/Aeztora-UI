import { Trash2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

export default function PopoverConfirm() {
  return (
    <div className="flex w-full max-w-sm items-center gap-3 rounded-xl border bg-card py-2.5 pr-2.5 pl-4 text-sm shadow-raised">
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">Backup from 2 November</p>
        <p className="text-xs text-muted-foreground">1.4 GB, made at 03:00</p>
      </div>
      <Popover>
        <PopoverTrigger render={<Button variant="ghost" size="icon" aria-label="Delete backup" />}>
          <Trash2Icon />
        </PopoverTrigger>
        <PopoverContent align="end" className="w-60">
          <PopoverHeader>
            <PopoverTitle>Delete this backup?</PopoverTitle>
            <PopoverDescription>You still have 6 newer ones.</PopoverDescription>
          </PopoverHeader>
          <div className="grid grid-cols-2 gap-2">
            <PopoverClose render={<Button variant="outline" size="sm" />}>Keep</PopoverClose>
            <PopoverClose render={<Button variant="destructive" size="sm" />}>Delete</PopoverClose>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
