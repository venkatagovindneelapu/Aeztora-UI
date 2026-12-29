import { FaceScale } from "@/components/ui/face-scale";

const steps = [
  { value: "1", label: "Bad" },
  { value: "2", label: "Not great" },
  { value: "3", label: "Fine" },
  { value: "4", label: "Good" },
  { value: "5", label: "Wonderful" },
];

export default function FaceScaleDemo() {
  return (
    <div className="grid w-full max-w-xs gap-5">
      <p id="face-crossing" className="text-center text-sm text-balance text-muted-foreground">
        How was the 14:20 crossing to Skarholm?
      </p>
      <FaceScale steps={steps} defaultValue="4" aria-labelledby="face-crossing" />
    </div>
  );
}
