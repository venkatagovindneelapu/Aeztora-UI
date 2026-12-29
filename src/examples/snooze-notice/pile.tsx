import { SnoozeNotice } from "@/components/ui/snooze-notice";

const choices = [
  { label: "1 hour", at: "10:15" },
  { label: "Lunch", at: "12:30" },
  { label: "Tomorrow", at: "09:00" },
];

export default function SnoozeNoticePile() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <SnoozeNotice title="Call the glazier" detail="About the north window" choices={choices} />
      <SnoozeNotice title="Water the seedlings" choices={choices} defaultSnoozed={choices[1]} />
      <SnoozeNotice title="Send June hours to Petra" choices={choices} defaultSnoozed={choices[2]} />
    </div>
  );
}
