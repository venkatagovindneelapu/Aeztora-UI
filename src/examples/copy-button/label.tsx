import { CopyButton } from "@/components/ui/copy-button";

export default function CopyButtonLabel() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <CopyButton variant="outline" value="https://example.com/s/q3-review">
        Copy link
      </CopyButton>
      <CopyButton variant="secondary" size="sm" value="VIT-2048" copiedText="Copied VIT-2048">
        VIT-2048
      </CopyButton>
    </div>
  );
}
