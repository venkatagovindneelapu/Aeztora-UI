import { SnoozeNotice } from "@/components/ui/snooze-notice";

export default function SnoozeNoticeDemo() {
  return (
    <SnoozeNotice
      title="Turn the sourdough"
      detail="Second fold, due 14:30"
      choices={[
        { label: "10 min", at: "14:40" },
        { label: "30 min", at: "15:00" },
        { label: "2 hours", at: "16:30" },
        { label: "Tonight", at: "20:00" },
      ]}
    />
  );
}
