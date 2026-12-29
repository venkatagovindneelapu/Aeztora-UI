import { AsyncButton } from "@/components/ui/async-button";

export default function AsyncButtonStates() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <AsyncButton status="idle">Publish</AsyncButton>
      <AsyncButton status="pending" pendingText="Publishing">
        Publish
      </AsyncButton>
      <AsyncButton status="done" doneText="Published">
        Publish
      </AsyncButton>
      <AsyncButton status="failed">Publish</AsyncButton>
      <AsyncButton disabled>Publish</AsyncButton>
    </div>
  );
}
