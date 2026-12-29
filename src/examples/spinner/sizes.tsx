import { Spinner } from "@/components/ui/spinner";

export default function SpinnerSizes() {
  return (
    <div className="flex items-center gap-6">
      <Spinner variant="ring" className="size-3" />
      <Spinner variant="ring" />
      <Spinner variant="ring" className="size-6" />
      <Spinner variant="ring" className="size-8 text-brand" />
    </div>
  );
}
