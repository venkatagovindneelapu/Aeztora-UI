import { ImageUpIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

export default function EmptyOutline() {
  return (
    <Empty variant="outline" className="max-w-md">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <ImageUpIcon />
        </EmptyMedia>
        <EmptyTitle>Add photos of the flat</EmptyTitle>
        <EmptyDescription>Listings with five photos or more get twice as many visits.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm">Choose photos</Button>
      </EmptyContent>
    </Empty>
  );
}
