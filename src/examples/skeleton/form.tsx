import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonForm() {
  return (
    <div role="status" aria-label="Loading form" className="flex w-full max-w-xs flex-col gap-5">
      <div className="space-y-2.5">
        <Skeleton className="h-3.5 w-20" />
        <Skeleton className="h-8 w-full rounded-lg" />
      </div>
      <div className="space-y-2.5">
        <Skeleton className="h-3.5 w-28" />
        <Skeleton className="h-20 w-full rounded-lg" />
      </div>
      <Skeleton className="h-8 w-28 rounded-lg" />
    </div>
  );
}
