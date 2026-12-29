import { BuildStamp } from "@/components/ui/build-stamp";

export default function BuildStampDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <div className="flex flex-col gap-1">
        <p className="font-heading text-lg font-semibold tracking-tight">Something not right?</p>
        <p className="text-sm text-muted-foreground">Copy the stamp into your message and we know exactly what you see.</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <BuildStamp product="Tidewater" version="4.12.0" commit="8f3ac21" builtAt="2026-11-24T09:32:00Z" />
        <a href="#support" className="text-sm font-medium underline underline-offset-4">
          Write to support
        </a>
      </div>
    </div>
  );
}
