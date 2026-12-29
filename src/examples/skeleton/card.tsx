import { Skeleton, SkeletonText } from "@/components/ui/skeleton";
import { Tray, TrayFooter, TraySheet } from "@/components/ui/tray";

export default function SkeletonCard() {
  return (
    <Tray role="status" aria-label="Loading article" className="w-full max-w-64">
      <TraySheet className="space-y-3 p-3">
        <Skeleton className="aspect-video w-full" />
        <SkeletonText lines={2} />
      </TraySheet>
      <TrayFooter className="justify-between">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-10" />
      </TrayFooter>
    </Tray>
  );
}
