import { Skeleton } from "@/components/ui/skeleton";

const names = ["w-32", "w-24", "w-36", "w-28"];

export default function SkeletonTable() {
  return (
    <div role="status" aria-label="Loading members" className="w-full max-w-md divide-y rounded-lg border">
      {names.map((width) => (
        <div key={width} className="flex h-12 items-center gap-3 px-3">
          <Skeleton className="size-6 shrink-0 rounded-full" />
          <div className="flex-1">
            <Skeleton className={`h-3.5 ${width}`} />
          </div>
          <Skeleton className="h-5 w-14 rounded-full" />
          <Skeleton className="size-4 rounded-sm" />
        </div>
      ))}
    </div>
  );
}
