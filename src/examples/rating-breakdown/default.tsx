import { RatingBreakdown } from "@/components/ui/rating-breakdown";

export default function RatingBreakdownDemo() {
  return <RatingBreakdown counts={[14, 11, 37, 168, 642]} className="max-w-md rounded-xl bg-card p-5 shadow-raised ring-1 ring-foreground/10" />;
}
