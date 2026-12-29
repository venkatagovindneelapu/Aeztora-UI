import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

export default function NativeSelectSizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {(["sm", "default", "lg"] as const).map((size) => (
        <NativeSelect key={size} size={size} defaultValue="newest" aria-label={`Sort by, ${size}`}>
          <NativeSelectOption value="newest">Newest first</NativeSelectOption>
          <NativeSelectOption value="oldest">Oldest first</NativeSelectOption>
          <NativeSelectOption value="name">Name</NativeSelectOption>
        </NativeSelect>
      ))}
    </div>
  );
}
