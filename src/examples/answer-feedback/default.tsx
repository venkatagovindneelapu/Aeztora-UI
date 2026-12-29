import { AnswerFeedback } from "@/components/ui/answer-feedback";

export default function AnswerFeedbackDemo() {
  return (
    <div className="flex min-h-56 w-full max-w-md flex-col justify-center gap-3">
      <p className="text-sm/relaxed">
        You can return the tent until 9 January. Fold it dry and hand it in at any shop.
      </p>
      <AnswerFeedback defaultRating="down" />
    </div>
  );
}
