import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

export default function SpinnerButton() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button disabled>
        <Spinner aria-hidden data-icon="inline-start" />
        Publishing
      </Button>
      <Button variant="outline" disabled>
        <Spinner aria-hidden variant="spokes" data-icon="inline-start" />
        Checking
      </Button>
      <Button variant="outline" size="icon" disabled aria-label="Refreshing">
        <Spinner aria-hidden variant="ring" />
      </Button>
    </div>
  );
}
