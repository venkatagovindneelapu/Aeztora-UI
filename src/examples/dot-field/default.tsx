import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DotField } from "@/components/ui/dot-field";

export default function DotFieldDemo() {
  return (
    <section className="relative flex min-h-96 w-full max-w-2xl flex-col justify-end overflow-hidden rounded-xl border p-6 sm:p-8">
      <DotField gap={18} />
      <div className="relative w-fit max-w-md bg-background pt-6 pr-8">
        <Badge variant="outline">Now in 31 ports</Badge>
        <h3 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Every container, on the minute</h3>
        <Button size="lg" className="mt-6">Track a container</Button>
      </div>
    </section>
  );
}
