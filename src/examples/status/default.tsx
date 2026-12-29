import { Status } from "@/components/ui/status";

export default function StatusDemo() {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <Status variant="success" pulse>Online</Status>
      <Status variant="warning">Away</Status>
      <Status variant="destructive">Failing</Status>
      <Status hollow>Offline</Status>
    </div>
  );
}
