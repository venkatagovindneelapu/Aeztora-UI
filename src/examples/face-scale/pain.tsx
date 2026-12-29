import { FaceScale } from "@/components/ui/face-scale";

const steps = ["No pain", "Barely there", "Mild", "Uncomfortable", "Strong", "Very strong", "The worst I know"].map((label, index) => ({ value: String(index), label }));

export default function FaceScalePain() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      <h3 id="face-pain" className="text-center font-heading text-lg font-medium text-balance">
        How does your knee feel today?
      </h3>
      <FaceScale steps={steps} invert defaultValue="2" aria-labelledby="face-pain" />
    </div>
  );
}
