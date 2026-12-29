import { GoalPace } from "@/components/ui/goal-pace";

export default function GoalPaceDemo() {
  return (
    <GoalPace
      label="New bookings, fourth quarter"
      value={286400}
      target={450000}
      start="2026-10-01"
      end="2026-12-31"
      today="2026-12-04"
      format={{ style: "currency", currency: "USD" }}
      className="w-full max-w-md"
    />
  );
}
