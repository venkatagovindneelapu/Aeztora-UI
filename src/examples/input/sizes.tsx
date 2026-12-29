import { Input } from "@/components/ui/input";

export default function InputSizes() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Input size="sm" aria-label="Small" placeholder="Small, 28px" />
      <Input aria-label="Default" placeholder="Default, 32px" />
      <Input size="lg" aria-label="Large" placeholder="Large, 36px" />
    </div>
  );
}
