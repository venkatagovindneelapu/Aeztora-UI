import { Spinner } from "@/components/ui/spinner";

const forms = ["default", "ring", "spokes", "dots"] as const;

export default function SpinnerForms() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-10">
      {forms.map((form) => (
        <div key={form} className="flex w-14 flex-col items-center gap-3">
          <Spinner variant={form} className="size-5" />
          <span className="font-mono text-xs text-muted-foreground">{form}</span>
        </div>
      ))}
    </div>
  );
}
