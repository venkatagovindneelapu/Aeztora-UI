import { ShimmerText } from "@/components/ui/shimmer-text";

export default function ShimmerTextDemo() {
  return (
    <div className="w-full max-w-md">
      <ShimmerText className="font-heading text-3xl font-semibold tracking-tight">Reading 38 contracts</ShimmerText>
      <p className="mt-2 text-sm text-muted-foreground">You can close this page. We send a note when it is done.</p>
    </div>
  );
}
