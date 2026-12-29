import { PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button variant="outline" size="xs">Extra small</Button>
      <Button variant="outline" size="sm">Small</Button>
      <Button variant="outline">Default</Button>
      <Button variant="outline" size="lg">Large</Button>
      <Button variant="outline" size="icon" aria-label="Add">
        <PlusIcon />
      </Button>
    </div>
  );
}
